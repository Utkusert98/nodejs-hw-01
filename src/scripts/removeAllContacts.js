import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';

export const removeAllContacts = async () => {
  const existing = await readContacts();
  const removedCount = existing.length;
  await writeContacts([]);
  return { removed: removedCount };
};

console.log(await removeAllContacts());