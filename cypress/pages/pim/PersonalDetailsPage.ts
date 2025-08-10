class PersonalDetailsPage {
  assertLoaded(): void {
    cy.contains('h6.oxd-text', 'Personal Details').should('be.visible');
  }
}
export default new PersonalDetailsPage();