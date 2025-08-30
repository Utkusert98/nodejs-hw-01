import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';
import { createFakeContact } from '../utils/createFakeContact.js';


export const addOneContact = async (contact = null) => {
  const contacts = await readContacts();
  const newContact = contact ?? createFakeContact();
  contacts.push(newContact);
  await writeContacts(contacts);
  return newContact;
};


const created = await addOneContact();
console.log(created);