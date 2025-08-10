class Header {
  private readonly userMenuBtn = '.oxd-userdropdown-tab';
  private readonly menu = '.oxd-dropdown-menu';


  openMenu(): void {
    cy.get(this.userMenuBtn).click();
    cy.get(this.menu).should('be.visible');
  }

  logoutViaMenu(): void {
    this.openMenu();
    cy.contains(`${this.menu} a`, 'Logout').click();
  }

}
export default new Header();