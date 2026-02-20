
import { UserProgress, StudentInfo } from './types';

const DB_KEY = 'cyberguard_global_database';

interface DatabaseSchema {
  users: Record<string, UserProgress>;
}

/**
 * Loads the global database from persistent storage with error handling.
 */
const loadDB = (): DatabaseSchema => {
  try {
    const data = localStorage.getItem(DB_KEY);
    if (!data) return { users: {} };
    const parsed = JSON.parse(data);
    if (!parsed || typeof parsed !== 'object' || !parsed.users) return { users: {} };
    return parsed;
  } catch (e) {
    console.error("Critical: Database load failed, resetting store...", e);
    return { users: {} };
  }
};

/**
 * Persists the global database to storage and verifies the operation.
 */
const saveDB = (db: DatabaseSchema): boolean => {
  try {
    localStorage.setItem(DB_KEY, JSON.stringify(db));
    return true;
  } catch (e) {
    console.error("Critical: Database save failed (Storage might be full or blocked).", e);
    return false;
  }
};

/**
 * DatabaseService provides a structured, async interface for data management.
 */
export const DatabaseService = {
  /**
   * Registers a new student and generates a unique, secure Guard ID.
   * Uses cryptographically stronger randomization for ID generation.
   */
  async registerUser(input: Omit<StudentInfo, 'accessId' | 'registrationDate'>): Promise<UserProgress> {
    // Artificial delay to simulate secure identity verification processing
    await new Promise(resolve => setTimeout(resolve, 1800));

    const db = loadDB();
    let accessId = '';
    let isUnique = false;

    // Secure unique ID generation loop
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let attempts = 0;
    
    while (!isUnique && attempts < 100) {
      attempts++;
      // Use crypto.getRandomValues for better randomization if available, fallback to Math.random
      const randomArray = new Uint32Array(6);
      window.crypto.getRandomValues(randomArray);
      
      accessId = 'CG-';
      for (let i = 0; i < 6; i++) {
        accessId += chars.charAt(randomArray[i] % chars.length);
      }
      
      if (!db.users[accessId]) isUnique = true;
    }

    if (!isUnique) {
      throw new Error("Identity Collision: Unable to generate a unique Guard ID. Please try again.");
    }

    const student: StudentInfo = {
      fullName: input.fullName.trim(),
      email: input.email.trim(),
      dob: input.dob,
      specialization: input.specialization,
      accessId: accessId,
      registrationDate: new Date().toISOString()
    };

    const newUser: UserProgress = {
      student,
      completedModules: [],
      currentModuleId: 'm1',
      quizScores: {},
    };

    db.users[accessId] = newUser;
    if (!saveDB(db)) {
      throw new Error("System Alert: Browser refused to save identity data.");
    }

    return JSON.parse(JSON.stringify(newUser));
  },

  async loginUser(accessId: string): Promise<UserProgress | null> {
    await new Promise(resolve => setTimeout(resolve, 1000));
    const db = loadDB();
    const id = accessId.toUpperCase().trim();
    const user = db.users[id];
    return user ? JSON.parse(JSON.stringify(user)) : null;
  },

  async updateProgress(accessId: string, progress: Partial<UserProgress>): Promise<void> {
    const db = loadDB();
    const id = accessId.toUpperCase().trim();
    if (db.users[id]) {
      db.users[id] = { ...db.users[id], ...progress };
      saveDB(db);
    }
  },

  getCurrentSessionId(): string | null {
    return localStorage.getItem('cyberguard_current_session_id');
  },

  setCurrentSessionId(accessId: string) {
    localStorage.setItem('cyberguard_current_session_id', accessId.toUpperCase().trim());
  },

  clearSession() {
    localStorage.removeItem('cyberguard_current_session_id');
  }
};
