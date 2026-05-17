describe('TC-CAR — Carrito de compras', () => {

  beforeEach(() => {
    cy.fixture('products').as('products')
    cy.loginWithFixture()
  })

  afterEach(() => {
    cy.clearCart()
  })

  it('TC-CAR-001: Agregar producto al carrito', function () {
    cy.addToCart(this.products.existing.name)
    cy.get('#cart-total').should('not.contain', '0 item(s)')
  })

  it('TC-CAR-002: Modificar cantidad en el carrito', function () {
    cy.addToCart(this.products.existing.name)
    cy.visit('/index.php?route=checkout/cart')
    cy.get('input.form-control[name="quantity"]').first().clear().type('3')
    cy.get('button[data-original-title="Update"]').first().click()
    cy.contains('Success').should('be.visible')
  })

  it('TC-CAR-003: Eliminar producto del carrito', function () {
    cy.addToCart(this.products.existing.name)
    cy.visit('/index.php?route=checkout/cart')
    cy.get('button[data-original-title="Remove"]').first().click()
    cy.contains('Your shopping cart is empty!').should('be.visible')
  })

})