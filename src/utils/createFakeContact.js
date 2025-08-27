import { faker } from "@faker-js/faker";

export const createFakeContact = () => ({
  id: faker.string.uuid(),
  name: faker.person.fullName(),
  phone: faker.phone.number("+90 5## ### ## ##"),
  email: faker.internet.email(),
  job: faker.person.jobTitle(),
});