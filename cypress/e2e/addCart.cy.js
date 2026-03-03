describe('AddCart', () =>{
    it('Adicionar produto ao carrinho de compras', () => {
        cy.login('standard_user', 'secret_sauce')

        cy.get('.app_logo').should('exist')
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
        cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click()

        cy.get('[data-test="shopping-cart-badge"]').should('be.visible').and('have.text', '2')
        cy.get('#shopping_cart_container').click()

        cy.contains('Sauce Labs Backpack').should('be.visible')
        cy.contains('Sauce Labs Bike Light').should('be.visible')

        
    })

})
