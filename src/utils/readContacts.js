import fs from 'node:fs/promises';
import path from 'node:path';
import { PATH_DB } from '../constants/contacts.js';

const DB_PATH = path.resolve(PATH_DB);

export const readContacts = async () => {
  try {
    const raw = await fs.readFile(DB_PATH, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    // If file doesn't exist, create it and return empty array
    if (err.code === 'ENOENT') {
      await fs.mkdir(path.dirname(DB_PATH), { recursive: true });
      await fs.writeFile(DB_PATH, '[]', 'utf-8');
      return [];
    }
    // If JSON parse error, reset file to empty array
    if (err instanceof SyntaxError) {
      console.warn(`${DB_PATH} contains invalid JSON. Resetting to []`);
      await fs.writeFile(DB_PATH, '[]', 'utf-8');
      return [];
    }
    throw err;
  }
};
