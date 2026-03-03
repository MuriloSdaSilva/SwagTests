import { faker } from '@faker-js/faker';

export function criarDadosCheckout() {
  return {
    nome: faker.person.firstName(),
    sobrenome: faker.person.lastName(),
    zipCode: faker.location.zipCode('#####')
  };
}