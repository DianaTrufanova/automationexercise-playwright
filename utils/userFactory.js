const { faker } = require('@faker-js/faker');

function buildUser() {
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();
  return {
    name: `${firstName}${faker.string.alphanumeric(4)}`,
    email: `qa.${Date.now()}.${faker.string.alphanumeric(5).toLowerCase()}@example.com`,
    password: faker.internet.password({ length: 12 }),
    title: 'Mr',
    birth_date: '10',
    birth_month: 'May',
    birth_year: '1990',
    firstname: firstName,
    lastname: lastName,
    company: faker.company.name(),
    address1: faker.location.streetAddress(),
    address2: faker.location.secondaryAddress(),
    country: 'Canada',
    zipcode: faker.location.zipCode(),
    state: faker.location.state(),
    city: faker.location.city(),
    mobile_number: faker.phone.number(),
  };
}

module.exports = { buildUser };