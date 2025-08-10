class LoginPage {
  // Private selectors
  private readonly userNameField = 'input[name="username"]';
  private readonly passwordField = 'input[name="password"]';
  private readonly submitButton = 'button[type="submit"]';
  private readonly loginErrorMessage = '.oxd-alert-content-text';

  visit() {
    cy.visit('/auth/login');
  }

  fillUsername(username: string): void {
    cy.get(this.userNameField)
      .should('be.visible')
      .clear()
      .type(username);
  }

  fillPassword(password: string): void {
    cy.get(this.passwordField)
      .should('be.visible')
      .clear()
      .type(password);
  }

  submit(): void {
    cy.get(this.submitButton)
      .click();
  }

  loginAs(username: string, password: string): void {
    this.fillUsername(username);
    this.fillPassword(password);
    this.submit();
  }


  /**
   * Login using Admin credentials from fixture.
   */
  loginAsAdmin(): void {
    cy.fixture('adminUser').then((user) => {
      this.loginAs(user.username, user.password);
    });
  }

  verifySuccessfulLogin(): void {
    cy.url().should('include', '/dashboard');
  }


  verifyLoginError(): void {
    cy.get(this.loginErrorMessage)
      .should('be.visible')
      .and('contain.text', 'Invalid credentials');
  }
}
export default new LoginPage();
