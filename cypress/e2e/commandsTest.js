//Teste da utilização de Commands
beforeEach(() => {
  cy.visit('https://www.saucedemo.com/')
  cy.get('.login_logo').should('exist')
}
)


describe('Login', () => {
  it('Usuário loga com sucesso', () => {

    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('secret_sauce')

    cy.get('[data-test="login-button"]').click()
    cy.get('.title').should('exist')

  })
})