import { readContacts } from "../utils/readContacts.js";

export const getAllContacts = async () => {
  try {
    const contacts = await readContacts(); // Zaten JS objesi dönüyor
    console.log(contacts);
    return contacts;
  } catch (error) {
    console.error("Something went wrong:", error);
  }
};

getAllContacts();