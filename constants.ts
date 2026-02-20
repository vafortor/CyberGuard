
import { Module, GlossaryTerm, PracticeQuestion } from './types';

export const AUTHOR_INFO = {
  name: "Dr. Virgil K. Afortor, PhD, MBA, MSc",
  bio: "Dr. Virgil Kofi Afortor is a U.S. Navy veteran, an accomplished cybersecurity professional, researcher, and educator with over 20 years of experience. He holds a PhD in Technology Management with specialization in IT Project Management, an MSc, and MBA in Cybersecurity. Dr. Afortor has served as a Senior Consultant in organizations such as Deloitte & Touche, Booz Allen Hamilton, Leidos, and NTT Data Federal Services, specializing in cybersecurity frameworks, risk management, and compliance while supporting U.S. government contracts. He is a certified CompTIA Advanced Security Practitioner (CASP) and a Navy Qualified Validator (NQV).",
  dedication: "This book is dedicated to my children, Gabrielle, Jadon, and Audrey — whose curiosity, resilience, and love inspire me every day."
};

export const REFERENCES = [
  "Ciampa, M. (2022). CompTIA Security+ Guide to Network Security Fundamentals (6th ed.). Cengage Learning.",
  "Laudon, K. C., & Laudon, J. P. (2020). Management Information Systems: Managing the Digital Firm (16th ed.). Pearson.",
  "Stallings, W. (2021). Network Security Essentials: Applications and Standards (6th ed.). Pearson.",
  "CISA (2024). Cybersecurity & Infrastructure Security Agency Guidelines.",
  "NIST (2023). Framework for Improving Critical Infrastructure Cybersecurity.",
  "European Union (2016). General Data Protection Regulation (GDPR).",
  "Google (2024). IT Support and Cybersecurity Professional Certificate Curriculum."
];

export const COURSE_MODULES: Module[] = [
  {
    id: 'm1',
    title: 'Introduction to Information Systems',
    weeks: '1',
    overview: 'An Information System (IS) is a complex arrangement of people, hardware, software, communication networks, data resources, and policies that collect, transform, and disseminate information in an organization.',
    learningObjectives: [
      'Define IS and its five core components.',
      'Differentiate between data and information.',
      'Explain the strategic importance of IS in modern business.'
    ],
    content: [
      {
        title: 'The Five Pillar Model',
        body: 'Every successful information system relies on five key components:\n1. Hardware: The physical components (servers, mobile devices).\n2. Software: The instructions (System vs Application software).\n3. Data: Raw facts processed into information.\n4. People: The most critical component; users and admins.\n5. Procedures: Rules for using the system and handling data.'
      },
      {
        title: 'Types of Information Systems',
        body: 'Systems are categorized by their organizational level:\n• TPS (Transaction Processing): Daily operations (e.g., POS systems).\n• MIS (Management Information): Routine reports for middle management.\n• DSS (Decision Support): Complex analytical tools for senior leaders.\n• ESS (Executive Support): High-level strategic visualization for CEOs.'
      }
    ],
    activity: 'Audit a local business. Identify one example of a TPS, MIS, and the specific hardware being used at the point of sale.',
    quiz: [
      { question: 'Which IS component represents business rules?', options: ['Hardware', 'Software', 'Procedures', 'Data'], correctAnswer: 2 },
      { question: 'A Point of Sale (POS) system in a grocery store is an example of what type of system?', options: ['MIS', 'TPS', 'DSS', 'ESS'], correctAnswer: 1 },
      { question: 'What is the most critical component of an information system?', options: ['Hardware', 'Software', 'People', 'Data'], correctAnswer: 2 },
      { question: 'Which system level is designed to support senior management in strategic planning?', options: ['Operational', 'Tactical', 'Strategic (ESS)', 'Knowledge Work'], correctAnswer: 2 },
      { question: 'Raw facts that have not yet been processed are called:', options: ['Information', 'Knowledge', 'Data', 'Insights'], correctAnswer: 2 }
    ]
  },
  {
    id: 'm2',
    title: 'Data and Databases',
    weeks: '2',
    overview: 'Data is raw, unorganized facts. Information is data that has been processed and made meaningful. A database is an organized collection of this data.',
    learningObjectives: [
      'Understand the relational database model.',
      'Define Primary and Foreign keys.',
      'Differentiate between structured and unstructured data.'
    ],
    content: [
      {
        title: 'The Relational Model',
        body: 'Developed by E.F. Codd, the relational model organizes data into tables (relations). Each table consists of rows (records) and columns (fields). This structure minimizes data redundancy and improves integrity through normalization.'
      },
      {
        title: 'Structured vs Unstructured Data',
        body: 'Structured data fits into predefined fields (e.g., SQL tables). Unstructured data (80% of enterprise data) includes emails, videos, and social media posts, requiring NoSQL databases or data lakes for storage.'
      },
      {
        title: 'Big Data and Analytics',
        body: 'Modern IS management involves the "3 Vs": Volume, Velocity, and Variety. Data warehouses aggregate historical data for long-term analysis, while Data Mining discovers hidden patterns in large datasets.'
      }
    ],
    activity: 'Design a simple database schema for a library with tables for Books, Members, and Loans. Define the Primary Keys for each.',
    quiz: [
      { question: 'What uniquely identifies a record in a table?', options: ['Field', 'Foreign Key', 'Primary Key', 'Index'], correctAnswer: 2 },
      { question: 'Which of the following is an example of "Unstructured Data"?', options: ['A SQL Table', 'An Excel Sheet', 'A YouTube Video', 'A CSV File'], correctAnswer: 2 },
      { question: 'The "3 Vs" of Big Data include Volume, Variety, and what?', options: ['Value', 'Validity', 'Velocity', 'Virtualization'], correctAnswer: 2 },
      { question: 'Which key is used to link two tables together in a relational database?', options: ['Primary Key', 'Foreign Key', 'Unique Key', 'Master Key'], correctAnswer: 1 },
      { question: 'A collection of related records in a database is called a:', options: ['Column', 'Field', 'Table', 'Schema'], correctAnswer: 2 }
    ]
  },
  {
    id: 'm3',
    title: 'Fundamentals of Cybersecurity',
    weeks: '3',
    overview: 'Cybersecurity is the practice of protecting systems, networks, and programs from digital attacks aimed at accessing, changing, or destroying sensitive information.',
    learningObjectives: [
      'Apply the CIA Triad to real-world scenarios.',
      'Identify malware types (Ransomware, Trojans, Worms).',
      'Explain Social Engineering tactics.'
    ],
    content: [
      {
        title: 'The CIA Triad',
        body: '• Confidentiality: Protecting data from unauthorized access (Encryption).\n• Integrity: Ensuring data remains accurate and unaltered (Hashing).\n• Availability: Ensuring systems are accessible when needed (Backups/Redundancy).'
      },
      {
        title: 'Threat Landscape',
        body: 'Malware (Malicious Software) includes:\n• Viruses: Require human action to spread.\n• Worms: Self-replicating over networks.\n• Ransomware: Encrypts data for payment.\n• Spyware: Secretly monitors user activity.'
      },
      {
        title: 'Social Engineering',
        body: 'Hackers often exploit "the human element" via Phishing (email), Vishing (voice), and Smishing (SMS). Psychological triggers like urgency, authority, and fear are used to bypass technical controls.'
      }
    ],
    activity: 'Analyze a suspected phishing email. List three "red flags" (e.g., sense of urgency, mismatched URLs, poor grammar).',
    quiz: [
      { question: 'Which principle ensures data is not tampered with?', options: ['Confidentiality', 'Integrity', 'Availability', 'Encryption'], correctAnswer: 1 },
      { question: 'Which type of malware self-replicates across a network without user interaction?', options: ['Virus', 'Worm', 'Trojan', 'Ransomware'], correctAnswer: 1 },
      { question: 'The practice of tricking users into giving up passwords is called:', options: ['Brute Force', 'DDoS', 'Social Engineering', 'SQL Injection'], correctAnswer: 2 },
      { question: 'Ransomware primarily attacks which part of the CIA Triad?', options: ['Confidentiality', 'Integrity', 'Availability', 'Accuracy'], correctAnswer: 2 },
      { question: 'Encryption is primarily used to achieve which goal?', options: ['Availability', 'Integrity', 'Confidentiality', 'Non-repudiation'], correctAnswer: 2 }
    ]
  },
  {
    id: 'm4',
    title: 'Cyber Hygiene and Safe Practices',
    weeks: '4',
    overview: 'Cyber hygiene refers to the practices and steps that users of computers and other devices take to maintain system health and improve online security.',
    learningObjectives: [
      'Create and manage complex passwords.',
      'Implement Multi-Factor Authentication (MFA).',
      'Secure personal devices and home networks.'
    ],
    content: [
      {
        title: 'Password Management',
        body: 'Modern standards recommend "Passphrases" (long strings of words) over complex short passwords. Use 12+ characters and never reuse passwords across sites. Password managers (Bitwarden, 1Password) are essential for secure storage.'
      },
      {
        title: 'Multi-Factor Authentication',
        body: 'MFA requires 2 of 3 factors:\n1. Something you know (Password).\n2. Something you have (Phone/Token).\n3. Something you are (Biometrics). MFA reduces account takeover risk by over 99%.'
      },
      {
        title: 'Public Wi-Fi and VPNs',
        body: 'Public Wi-Fi is often unencrypted, allowing "Man-in-the-Middle" attacks. Virtual Private Networks (VPNs) create a secure tunnel for your data, protecting it from local eavesdropping.'
      }
    ],
    activity: 'Enable MFA on your primary email and school account. Document the method used (SMS, App, or Physical Key).',
    quiz: [
      { question: 'Which is the most secure MFA factor?', options: ['Something you know', 'Something you have', 'Something you are', 'Secret question'], correctAnswer: 2 },
      { question: 'What is the recommended minimum length for a secure password?', options: ['6 characters', '8 characters', '12 characters', '16 characters'], correctAnswer: 2 },
      { question: 'A Virtual Private Network (VPN) helps protect against:', options: ['Viruses', 'Man-in-the-Middle attacks', 'Phishing emails', 'Hardware failure'], correctAnswer: 1 },
      { question: 'Which of the following is a "Something you have" factor?', options: ['Fingerprint', 'Password', 'USB Security Key', 'Mother\'s maiden name'], correctAnswer: 2 },
      { question: 'Why is it dangerous to reuse passwords across different websites?', options: ['It slows down your computer', 'One compromised site leads to many compromised accounts', 'It makes passwords harder to remember', 'It causes database errors'], correctAnswer: 1 }
    ]
  },
  {
    id: 'm5',
    title: 'Information System Management Basics',
    weeks: '5',
    overview: 'Management involves planning, organizing, leading, and controlling the IT resources of an organization to meet business objectives.',
    learningObjectives: [
      'Understand the IT service lifecycle.',
      'Describe roles like CIO, CISO, and SysAdmin.',
      'Explain the importance of IT Governance.'
    ],
    content: [
      {
        title: 'IT Leadership Roles',
        body: '• CIO (Chief Information Officer): Strategic vision and business alignment.\n• CISO (Chief Information Security Officer): Risk management and security strategy.\n• Database Admin (DBA): Performance and integrity of data storage.\n• Network Admin: Connectivity and infrastructure health.'
      },
      {
        title: 'IT Governance Frameworks',
        body: 'Frameworks like COBIT and ITIL provide standard procedures for managing IT services. Governance ensures that IT investments provide value and risks are mitigated appropriately.'
      },
      {
        title: 'Change Management',
        body: 'Unauthorized changes are a leading cause of system failure. A formal change management process involves Request, Review, Approval, Testing, and Implementation to ensure stability.'
      }
    ],
    activity: 'Research a job description for a "Cybersecurity Analyst". List the required certifications and soft skills mentioned.',
    quiz: [
      { question: 'Who is responsible for the overall security posture of a firm?', options: ['CIO', 'CISO', 'CEO', 'SysAdmin'], correctAnswer: 1 },
      { question: 'The process of ensuring IT systems align with business goals is called:', options: ['IT Support', 'IT Governance', 'Hardware Maintenance', 'Coding'], correctAnswer: 1 },
      { question: 'Which role focuses primarily on the health of the physical and logical connections between computers?', options: ['SysAdmin', 'DBA', 'Network Admin', 'Developer'], correctAnswer: 2 },
      { question: 'The framework often used for IT service management (ITSM) is:', options: ['SQL', 'ITIL', 'TCP/IP', 'HTTPS'], correctAnswer: 1 },
      { question: 'What is the main goal of Change Management?', options: ['To update software faster', 'To reduce risks and system instability', 'To save money on hardware', 'To hire more developers'], correctAnswer: 1 }
    ]
  },
  {
    id: 'm6',
    title: 'Digital Ethics and Cyber Laws',
    weeks: '6',
    overview: 'Ethics in the digital world involves the moral principles governing the use of computers. Cyber laws provide the legal framework for enforcement.',
    learningObjectives: [
      'Compare GDPR, FERPA, and COPPA.',
      'Understand Intellectual Property (IP) in the digital age.',
      'Discuss the ethics of AI and automated decision-making.'
    ],
    content: [
      {
        title: 'Privacy Regulations',
        body: '• GDPR (General Data Protection Regulation): Strict EU law on data "right to be forgotten".\n• FERPA: Protects student educational records in the US.\n• COPPA: Protects children under 13 from data collection without parental consent.'
      },
      {
        title: 'Intellectual Property (IP)',
        body: 'IP includes Trademarks, Copyrights, and Patents. Digital piracy and unauthorized software use (Shadow IT) present major legal and ethical challenges for organizations.'
      },
      {
        title: 'The Hacker Ethics',
        body: 'White Hat (Ethical): Permission-based testing.\nBlack Hat (Criminal): Malicious intent.\nGrey Hat: Ambiguous; might hack without permission but for "good" reasons.'
      }
    ],
    activity: 'Read your favorite social media app’s privacy policy. Identify what data they collect and if they sell it to third parties.',
    quiz: [
      { question: 'Which law protects children under 13?', options: ['GDPR', 'FERPA', 'COPPA', 'HIPAA'], correctAnswer: 2 },
      { question: 'The "Right to be Forgotten" is a key part of which law?', options: ['FERPA', 'GDPR', 'CFAA', 'SOPA'], correctAnswer: 1 },
      { question: 'A hacker who has permission to find vulnerabilities in a system is a:', options: ['Black Hat', 'Grey Hat', 'White Hat', 'Script Kiddie'], correctAnswer: 2 },
      { question: 'Which law protects the privacy of student educational records in the USA?', options: ['FERPA', 'COPPA', 'GDPR', 'HIPAA'], correctAnswer: 0 },
      { question: 'Trademarks, Patents, and Copyrights are types of:', options: ['Physical Property', 'Intellectual Property', 'Public Domain', 'Open Source'], correctAnswer: 1 }
    ]
  },
  {
    id: 'm7',
    title: 'Network and Infrastructure Fundamentals',
    weeks: '7',
    overview: 'Networks allow computers to communicate. Understanding how data moves across the internet is fundamental to managing and securing it.',
    learningObjectives: [
      'Describe the OSI 7-Layer Model.',
      'Explain DNS and IP addressing.',
      'Differentiate between LAN, WAN, and Cloud infrastructure.'
    ],
    content: [
      {
        title: 'The OSI Model',
        body: 'The Open Systems Interconnection model standardizes communication:\n1. Physical (Cables)\n2. Data Link (MAC addresses)\n3. Network (IP addresses/Routing)\n4. Transport (TCP/UDP)\n5. Session\n6. Presentation\n7. Application (HTTP/SMTP)'
      },
      {
        title: 'The Domain Name System (DNS)',
        body: 'DNS is the "phonebook of the internet". It translates human-readable names (google.com) into machine-readable IP addresses. DNS poisoning is a common attack where users are redirected to fake sites.'
      },
      {
        title: 'Cloud Computing',
        body: 'Infrastructure as a Service (IaaS), Platform (PaaS), and Software (SaaS). The cloud shifts management from CapEx (buying hardware) to OpEx (paying for usage), but introduces the "Shared Responsibility" security model.'
      }
    ],
    activity: 'Use the "ping" and "tracert" commands in a terminal. Document the number of hops it takes to reach a major website.',
    quiz: [
      { question: 'Which OSI layer handles routing?', options: ['Layer 2', 'Layer 3', 'Layer 4', 'Layer 7'], correctAnswer: 1 },
      { question: 'What does DNS stand for?', options: ['Data Network Service', 'Domain Name System', 'Digital Node Server', 'Direct Network Socket'], correctAnswer: 1 },
      { question: 'Which cloud model provides the user with just the software, such as Google Workspace or Office 365?', options: ['IaaS', 'PaaS', 'SaaS', 'DaaS'], correctAnswer: 2 },
      { question: 'Which protocol is used for securely browsing the web?', options: ['HTTP', 'HTTPS', 'FTP', 'SMTP'], correctAnswer: 1 },
      { question: 'Layer 1 of the OSI model is:', options: ['Application', 'Network', 'Physical', 'Transport'], correctAnswer: 2 }
    ]
  },
  {
    id: 'm8',
    title: 'Security Threats and Incident Response',
    weeks: '8',
    overview: 'No system is 100% secure. Incident response is the organized approach to managing the aftermath of a security breach or cyberattack.',
    learningObjectives: [
      'Define the phases of Incident Response (IR).',
      'Explain Business Continuity Planning (BCP).',
      'Understand Disaster Recovery (DR) basics.'
    ],
    content: [
      {
        title: 'The IR Lifecycle',
        body: '1. Preparation: Training and tools.\n2. Identification: Detecting the breach.\n3. Containment: Stopping the spread.\n4. Eradication: Removing the threat.\n5. Recovery: Restoring systems.\n6. Lessons Learned: Improving for the next time.'
      },
      {
        title: 'SIEM and SOC',
        body: 'Security Information and Event Management (SIEM) tools aggregate logs to find threats. The Security Operations Center (SOC) is the team that monitors these tools 24/7.'
      },
      {
        title: 'Disaster Recovery (DR)',
        body: 'DR focuses on restoring technical infrastructure (servers, data) after a disaster. Recovery Time Objective (RTO) is how long you can be down. Recovery Point Objective (RPO) is how much data you can lose.'
      }
    ],
    activity: 'Create a simple "Emergency Contact List" for a small business IT team, including ISP, Security Vendor, and Legal Counsel.',
    quiz: [
      { question: 'What is the first step in the IR lifecycle?', options: ['Identification', 'Containment', 'Preparation', 'Recovery'], correctAnswer: 2 },
      { question: 'Stopping a breach from spreading to other computers is part of which phase?', options: ['Identification', 'Containment', 'Eradication', 'Recovery'], correctAnswer: 1 },
      { question: 'RPO stands for:', options: ['Recovery Point Objective', 'Rapid Process Output', 'Remote Power Option', 'Risk Priority Order'], correctAnswer: 0 },
      { question: 'A SIEM tool is primarily used for:', options: ['Deleting files', 'Aggregating and analyzing log data', 'Building websites', 'Hardening servers'], correctAnswer: 1 },
      { question: 'The "Lessons Learned" phase happens:', options: ['During the attack', 'Before the attack', 'After systems are recovered', 'In the identification phase'], correctAnswer: 2 }
    ]
  },
  {
    id: 'm9',
    title: 'Careers in Information Systems and Cybersecurity',
    weeks: '9',
    overview: 'The field is vast and growing. This module explores the professional landscape, certifications, and required competencies.',
    learningObjectives: [
      'Compare various cybersecurity job roles.',
      'Identify key industry certifications (Security+, CISSP).',
      'Develop a roadmap for professional development.'
    ],
    content: [
      {
        title: 'Specialized Paths',
        body: '• Offensive (Red Team): Penetration testing and vulnerability research.\n• Defensive (Blue Team): Threat hunting and security engineering.\n• Compliance (GNC): Auditing and policy enforcement.\n• Forensics: Investigating digital crimes post-incident.'
      },
      {
        title: 'Certification Roadmap',
        body: '• Entry: CompTIA Security+, Google Cybersecurity Cert.\n• Intermediate: CySA+, PenTest+, SSCP.\n• Advanced: CISSP, CASP+, CISM.'
      }
    ],
    activity: 'Draft a short "Personal Statement" for a scholarship application focused on your interest in Cybersecurity.',
    quiz: [
      { question: 'Which certification is the entry-level standard?', options: ['CISSP', 'CISM', 'Security+', 'CEH'], correctAnswer: 2 },
      { question: 'Which team is responsible for "Offensive" security, such as penetration testing?', options: ['Blue Team', 'Green Team', 'Red Team', 'Yellow Team'], correctAnswer: 2 },
      { question: 'Which career path involves investigating digital crimes after they happen?', options: ['Penetration Tester', 'Network Admin', 'Digital Forensics', 'Security Auditor'], correctAnswer: 2 },
      { question: 'The CISSP certification is considered:', options: ['Entry-level', 'For beginners', 'Advanced/Professional-level', 'Only for developers'], correctAnswer: 2 },
      { question: 'Soft skills, such as communication, are:', options: ['Not important in IT', 'Only for managers', 'Essential for technical roles to explain risks', 'Required only for the CEO'], correctAnswer: 2 }
    ]
  },
  {
    id: 'm10',
    title: 'Final Project Guide',
    weeks: '10',
    overview: 'The culmination of the course. Apply all concepts to design a secure, efficient Information System for a fictional organization.',
    learningObjectives: [
      'Integrate all 9 modules into a comprehensive design.',
      'Demonstrate mastery of the CIA Triad application.',
      'Defend technical choices in a professional presentation.'
    ],
    content: [
      {
        title: 'Project Requirements',
        body: 'Your final project must include:\n1. Organizational Profile.\n2. Hardware/Software Inventory.\n3. Database Schema Diagram.\n4. Network Topology Map.\n5. Risk Assessment and Security Plan (MFA, Encryption, IR steps).'
      },
      {
        title: 'Success Criteria',
        body: 'Projects will be evaluated on Technical Accuracy (40%), Security Depth (30%), Documentation Quality (20%), and Presentation (10%). Use the rubrics provided in Chapter 10 worksheets.'
      }
    ],
    activity: 'Create a "Mind Map" of your proposed final project, linking each core requirement to a specific module from this course.',
    quiz: [
      { question: 'What is the most important success criteria?', options: ['Presentation', 'Technical Accuracy', 'Security Depth', 'Documentation'], correctAnswer: 1 },
      { question: 'A visual map of how computers are connected is called a:', options: ['Database Schema', 'Network Topology', 'Code Review', 'Risk Register'], correctAnswer: 1 },
      { question: 'In the security plan, using multiple types of defense is called:', options: ['Single Point of Failure', 'Defense in Depth', 'Flat Network', 'Open Access'], correctAnswer: 1 },
      { question: 'Which part of the project describes the "business rules" for using the system?', options: ['Hardware list', 'Procedures', 'IP addresses', 'Logo design'], correctAnswer: 1 },
      { question: 'The final project integrates knowledge from how many previous modules?', options: ['3', '5', '9', 'None'], correctAnswer: 2 }
    ]
  }
];

export const GLOSSARY: GlossaryTerm[] = [
  { term: "CIA Triad", definition: "A model designed to guide policies for information security within an organization: Confidentiality, Integrity, and Availability." },
  { term: "Encryption", definition: "The process of converting information or data into a code, especially to prevent unauthorized access." },
  { term: "MFA", definition: "Multi-Factor Authentication; a security system that requires more than one method of authentication from independent categories of credentials." },
  { term: "VPN", definition: "Virtual Private Network; extends a private network across a public network and enables users to send and receive data as if their computing devices were directly connected to the private network." },
  { term: "SQL", definition: "Structured Query Language; a standard language for managing and manipulating databases." },
  { term: "Phishing", definition: "The fraudulent practice of sending emails purporting to be from reputable companies in order to induce individuals to reveal personal information." },
  { term: "GDPR", definition: "General Data Protection Regulation; a legal framework that sets guidelines for the collection and processing of personal information from individuals who live in the European Union." },
  { term: "OSI Model", definition: "Open Systems Interconnection model; a conceptual model that characterizes and standardizes the communication functions of a telecommunication or computing system." },
  { term: "SIEM", definition: "Security Information and Event Management; technology that supports threat detection, compliance, and security incident management through the collection and analysis of security events." },
  { term: "SysAdmin", definition: "System Administrator; a person who is responsible for the configuration, and reliable operation of computer systems; especially multi-user computers, such as servers." }
];

export const PRACTICE_QUESTIONS: PracticeQuestion[] = [
  { question: "What are the five components of an Information System?", answer: "Hardware, Software, Data, People, and Procedures." },
  { question: "What is the difference between a Virus and a Worm?", answer: "A virus requires human interaction (like opening an attachment) to spread, while a worm is self-replicating and can spread across a network without user action." },
  { question: "Explain the 'Confidentiality' part of the CIA Triad.", answer: "Confidentiality ensures that sensitive information is only accessible to those who are authorized to see it, often through the use of encryption and access controls." },
  { question: "What does the OSI model layer 3 handle?", answer: "The Network layer handles routing and logical addressing, primarily using IP addresses to move data between different networks." },
  { question: "What is the goal of Business Continuity Planning (BCP)?", answer: "BCP aims to ensure that an organization can continue its essential operations during and after a significant disruption or disaster." }
];
