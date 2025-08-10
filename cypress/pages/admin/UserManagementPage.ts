import Select from '../components/Select';
import Table from '../components/Table';

class UserManagementPage {
  private readonly panel = 'form.oxd-form';
  private readonly table = new Table();

  typeUsername(username: string): void {
    cy.contains(this.panel + ' label', 'Username').parent().find('input').clear().type(username);
  }

  selectUserRole(role: string): void {
    Select.chooseByLabel('User Role', role);
  }

  selectStatus(status: string): void {
    Select.chooseByLabel('Status', status);
  }

  clickSearch(): void {
    cy.contains(this.panel + ' button', 'Search').click();
  }

  get results(): Table {
    return this.table;
  }

  // Locator for the "Records Found" element
  private recordsFoundLabel = () => cy.contains(/Records Found/i);

  /**
   * Get the numeric count from the "Records Found" label.
   * @returns {Cypress.Chainable<number>} The number of records found.
   */
  getRecordsFoundCount(): Cypress.Chainable<number> {
    return this.recordsFoundLabel()
      .invoke('text')
      .then(text => {
        const match = text.match(/\d+/);
        if (!match) {
          throw new Error('"Records Found" label does not contain a number');
        }
        return Number(match[0]);
      });
  }

  /**
   * Verify that "Records Found" count is greater than 0.
   */
  verifyRecordsFoundGreaterThanZero(): void {
    this.getRecordsFoundCount().then(count => {
      expect(count, '"Records Found" should be greater than 0').to.be.greaterThan(0);
    });
  }

}
export default new UserManagementPage();