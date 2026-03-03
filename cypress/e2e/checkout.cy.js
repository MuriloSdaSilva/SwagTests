import { criarDadosCheckout } from '../support/faker';

describe('Checkout', () =>{

    it("Realizar checkout completo", () =>{
        const usuarioCheckout = criarDadosCheckout()

        //Acessar o site
        cy.visit('https://www.saucedemo.com/')
        cy.get('[data-test="username"]').type('standard_user')
        cy.get('[data-test="password"]').type('secret_sauce')
        cy.get('[data-test="login-button"]').click()

        //Adicionar no carrinho
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
        cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click()
        cy.get('[data-test="shopping-cart-badge"]').should('be.visible').and('have.text', '2')
        cy.get('#shopping_cart_container').click()

        //Checkout
        cy.get('[data-test="checkout"]').click()
        cy.get('[data-test="firstName"]').type(usuarioCheckout.nome)
        cy.get('[data-test="lastName"]').type(usuarioCheckout.sobrenome)
        cy.get('[data-test="postalCode"]').type(usuarioCheckout.zipCode)
        cy.get('[data-test="continue"]').click()
        cy.get('[data-test="finish"]').click()
        cy.get('[data-test="complete-header"]').should('contain.text', 'Thank you for your order!')
    })

})