import fs from "fs/promises";
import { PATH_DB } from "../constants/contacts.js";

export const writeContacts = async (updatedContacts) => {
  try {
    await fs.writeFile(PATH_DB, JSON.stringify(updatedContacts, null, 2), "utf8");
    console.log("Data successfully written to file.");
  } catch (error) {
    console.error("Error writing to file:", error);
  }
};