import BasePage from '../BasePage';

class AdminPage {
  private usersMenuItem = () => cy.contains('Users');

  visit(): void {
    cy.visit('/admin/viewSystemUsers');
    BasePage.waitForReady();
    BasePage.expectHeader('System Users');
  }

  /**
     * Open the Users page from the Admin module.
     */
  openUsers(): void {
    this.usersMenuItem().click();
    // Optional: verify page header
    cy.contains('h6', 'User Management').should('be.visible');
  }

}
export default new AdminPage();