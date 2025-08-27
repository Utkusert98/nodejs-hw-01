import { readContacts } from "../utils/readContacts.js";
import { writeContacts } from "../utils/writeContacts.js";
import { createFakeContact } from "../utils/createFakeContact.js";

export const generateContacts = async (count = 5) => {
  try {
    const contacts = await readContacts(); 
    for (let i = 0; i < count; i++) {
      contacts.push(createFakeContact());
    }
    await writeContacts(contacts);
    console.log(`${count} contacts generated successfully!`);
  } catch (error) {
    console.error("Something went wrong:", error);
  }
};

generateContacts();
