class BasePage {
  private readonly pageLoader = '.oxd-loading-spinner';
  private readonly loginUrlPart = '/auth/login';
  private readonly loginUsernameInput = 'input[name="username"]';
  private readonly userDropdownTab = '.oxd-userdropdown-tab';
  private readonly logoutMenuItem = '.oxd-dropdown-menu a';

  waitForReady(): void {
    cy.get('body');
    cy.get(this.pageLoader, { timeout: 10000 }).should('not.exist');
  }

  expectHeader(text: string): void {
    cy.contains(text).should('be.visible');
  }

logout(opts?: { timeout?: number }): void {
  const t = opts?.timeout ?? 2000;

  cy.get(this.userDropdownTab).click();
  // Workaround: wait for dropdown to fully render and avoid app error
  cy.wait(t);

  cy.contains(this.logoutMenuItem, 'Logout').click();
  // Workaround: wait for redirect to complete
  cy.wait(t);

  cy.url().should('include', this.loginUrlPart);
  cy.get(this.loginUsernameInput).should('be.visible');
}

}

export default new BasePage();