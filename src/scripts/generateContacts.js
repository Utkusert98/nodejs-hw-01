import { faker } from "@faker-js/faker";
import fs from "fs/promises";
import { PATH_DB } from "../constants/contacts.js";

const generateContacts = async () => {
  const contacts = [];

  for (let i = 0; i < 10; i++) {
    contacts.push({
      id: faker.string.uuid(),
      name: faker.person.fullName(),
      email: faker.internet.email(),
      phone: faker.phone.number(),
    });
  }

  await fs.writeFile(PATH_DB, JSON.stringify(contacts, null, 2));
  console.log("Contacts generated successfully!");
};

generateContacts();