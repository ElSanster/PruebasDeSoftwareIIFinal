describe('TC-BUS — Búsqueda de productos', () => {

  beforeEach(() => {
    cy.fixture('products').as('products')
    cy.visit('/')
  })

  it('TC-BUS-001: Búsqueda con resultado existente', function () {
    cy.get('input[name="search"]').type(this.products.existing.name)
    cy.get('button.btn-default[type="button"]').click()
    cy.get('.product-thumb').should('have.length.greaterThan', 0)
  })

  it('TC-BUS-002: Búsqueda sin resultados', function () {
    cy.get('input[name="search"]').type(this.products.nonexistent.name)
    cy.get('button.btn-default[type="button"]').click()
    cy.contains('There is no product that matches the search criteria')
      .should('be.visible')
  })

  it('TC-BUS-003: Abrir detalle de un producto', function () {
    cy.get('input[name="search"]').type(this.products.detail.name)
    cy.get('button.btn-default[type="button"]').click()
    cy.get('.product-thumb').first().find('a').first().click()
    cy.get('h1').should('be.visible')
    cy.get('#button-cart').should('be.visible')
  })

})