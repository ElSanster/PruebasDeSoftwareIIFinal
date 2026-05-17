describe('TC-REG — Registro de usuario', () => {

  beforeEach(() => {
    cy.fixture('users').as('users')
  })

  it('TC-REG-001: Registro exitoso de nuevo usuario', function () {
    cy.visit('/index.php?route=account/register')
    cy.get('#input-firstname').type(this.users.new.firstname)
    cy.get('#input-lastname').type(this.users.new.lastname)
    cy.get('#input-email').type(`newuser_${Date.now()}@test.com`)
    cy.get('#input-telephone').type(this.users.new.phone)
    cy.get('#input-password').type(this.users.new.password)
    cy.get('#input-confirm').type(this.users.new.password)
    cy.get('input[name="agree"]').check()
    cy.get('input[value="Continue"]').click()
    cy.contains('Your Account Has Been Created!').should('be.visible')
  })

  it('TC-REG-002: Registro con email ya existente', function () {
    cy.visit('/index.php?route=account/register')
    cy.get('#input-firstname').type(this.users.new.firstname)
    cy.get('#input-lastname').type(this.users.new.lastname)
    cy.get('#input-email').type(this.users.valid.email)
    cy.get('#input-telephone').type(this.users.new.phone)
    cy.get('#input-password').type(this.users.new.password)
    cy.get('#input-confirm').type(this.users.new.password)
    cy.get('input[name="agree"]').check()
    cy.get('input[value="Continue"]').click()
    cy.contains('Warning').should('be.visible')
  })

  it('TC-REG-003: Registro con campos obligatorios vacíos', () => {
    cy.visit('/index.php?route=account/register')
    cy.get('input[value="Continue"]').click()
    cy.get('.text-danger').should('have.length.greaterThan', 0)
  })

})

describe('TC-LOG — Inicio de sesión', () => {

  beforeEach(() => {
    cy.fixture('users').as('users')
  })

  it('TC-LOG-001: Login exitoso con credenciales válidas', function () {
    cy.login(this.users.valid.email, this.users.valid.password)
    cy.url().should('include', 'route=account/account')
    cy.contains('My Account').should('be.visible')
  })

  it('TC-LOG-002: Login con contraseña incorrecta', function () {
    cy.login(this.users.invalid.email, this.users.invalid.password)
    cy.contains('Warning: No match for E-Mail Address and/or Password')
      .should('be.visible')
  })

  it('TC-LOG-003: Recuperación de contraseña', function () {
    cy.visit('/index.php?route=account/forgotten')
    cy.get('#input-email').type(this.users.valid.email)
    cy.get('input[value="Continue"]').click()
    cy.contains('An e-mail with a confirmation link has been sent').should('be.visible')
  })

})