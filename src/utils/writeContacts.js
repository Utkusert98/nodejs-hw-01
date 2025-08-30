import fs from 'node:fs/promises';
import path from 'node:path';
import { PATH_DB } from '../constants/contacts.js';

const DB_PATH = path.resolve(PATH_DB);

export const writeContacts = async (updatedContacts) => {
  await fs.mkdir(path.dirname(DB_PATH), { recursive: true });
  await fs.writeFile(DB_PATH, JSON.stringify(updatedContacts, null, 2), 'utf-8');
  return updatedContacts;
};