// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
Cypress.Commands.add('login', (email, password) => {
  cy.visit('/index.php?route=account/login')
  cy.get('#input-email').type(email)
  cy.get('#input-password').type(password)
  cy.get('input[value="Login"]').click()
  cy.url().should('include', 'route=account/account')
})

Cypress.Commands.add('addToCart', (productName) => {
  cy.get('input[name="search"]').type(productName)
  cy.get('button.btn-default[type="button"]').click()
  cy.get('.product-thumb').first().find('button[onclick*="cart.add"]').click()
  cy.contains('Success').should('be.visible')
})

Cypress.Commands.add('loginWithFixture', () => {
  cy.fixture('users').then(u => {
    cy.login(u.valid.email, u.valid.password)
  })
})

Cypress.Commands.add('addToCart', (productName) => {
  cy.get('input[name="search"]').clear().type(productName)
  cy.get('button.btn-default[type="button"]').click()
  cy.get('.product-thumb').first().find('button[onclick*="cart.add"]').click()
  cy.contains('Success').should('be.visible')
})

Cypress.Commands.add('clearCart', () => {
  cy.visit('/index.php?route=checkout/cart')
  cy.get('body').then($body => {
    if ($body.find('button[data-original-title="Remove"]').length > 0) {
      cy.get('button[data-original-title="Remove"]').each($btn => {
        cy.wrap($btn).click()
      })
    }
  })
})

Cypress.Commands.add('loginWithFixture', () => {
  cy.fixture('users').then(u => cy.login(u.valid.email, u.valid.password))
})

Cypress.Commands.add('createTestUser', () => {
  // Lo hace via UI una sola vez antes de la suite
  cy.visit('/index.php?route=account/register')
  cy.get('#input-firstname').type('John')
  cy.get('#input-lastname').type('Doe')
  cy.get('#input-email').type('johndoe@test.com')
  cy.get('#input-telephone').type('3001234567')
  cy.get('#input-password').type('Test@1234')
  cy.get('#input-confirm').type('Test@1234')
  cy.get('input[name="agree"]').check()
  cy.get('input[value="Continue"]').click()
  cy.contains('Your Account Has Been Created!').should('be.visible')
})
// cypress/support/commands.js
Cypress.Commands.add('resetTestUser', () => {
  // Hace logout si hay sesión activa
  cy.visit('/index.php?route=account/logout')
  cy.clearCookies()
  cy.clearLocalStorage()
})