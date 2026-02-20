
import { GoogleGenAI, Modality } from "@google/genai";
import { StudentInfo } from "./types";

// Guideline implementation for audio decoding
function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

export const speakText = async (text: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: `Read this academic content clearly: ${text}` }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Kore' },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (base64Audio) {
      const outputAudioContext = new (window.AudioContext || (window as any).webkitAudioContext)({sampleRate: 24000});
      const audioBuffer = await decodeAudioData(
        decode(base64Audio),
        outputAudioContext,
        24000,
        1,
      );
      const source = outputAudioContext.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(outputAudioContext.destination);
      source.start();
      return true;
    }
  } catch (error) {
    console.error("TTS Error:", error);
  }
  return false;
};

export const getTutorResponse = async (
  userPrompt: string, 
  moduleTitle: string, 
  history: { role: 'user' | 'model', parts: { text: string }[] }[],
  student?: StudentInfo | null
) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const studentContext = student ? `The student's name is ${student.fullName} and their specialization is ${student.specialization}. Please tailor your examples to their interests where appropriate (e.g., if they are 'Offensive', use red-teaming examples).` : '';

  try {
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      history: history,
      config: {
        systemInstruction: `You are "CyberBot", an expert academic tutor for the course "Foundations of Information Systems Management & Cybersecurity" by Dr. Virgil K. Afortor. 
        You are currently helping a student with the module: "${moduleTitle}". 
        ${studentContext}
        Be encouraging, concise, and professional. 
        DO NOT recommend any YouTube videos or external video links. All your guidance must be text-based and focused on the course material provided.
        If the student asks about something outside the scope, gently bring them back to the course material.`,
        temperature: 0.7,
      },
    });

    const result = await chat.sendMessage({ message: userPrompt });
    return result.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm having a bit of trouble connecting to my digital brain right now. Can you try again?";
  }
};
