import BasePage from '../BasePage';
import Select from '../components/Select';
import Table from '../components/Table';

class EmployeeListPage {
  private readonly panel = 'form.oxd-form';
  private readonly addButton = 'button.oxd-button.oxd-button--medium.oxd-button--secondary';
  private readonly table = new Table();

  visit(): void {
    cy.visit('/pim/viewEmployeeList');
    BasePage.waitForReady();
    BasePage.expectHeader('Employee Information');
  }

  typeEmployeeId(id: string): void {
    cy.contains('.oxd-input-group', /^Employee Id$/i)
      .find('input')
      .should('exist')
      .clear()
      .type(id, { delay: 0 });
  }

  typeEmployeeName(name: string): void {
    cy.contains(this.panel + ' label', 'Employee Name').parent().find('input').clear().type(name);
    cy.get('.oxd-autocomplete-dropdown').then($dd => {
      if ($dd.length) cy.get('.oxd-autocomplete-dropdown > *').first().click();
    });
  }

  selectJobTitle(title: string): void {
    Select.chooseByLabel('Job Title', title);
  }

  selectEmploymentStatus(status: string): void {
    Select.chooseByLabel('Employment Status', status);
  }

  selectSubUnit(unit: string): void {
    Select.chooseByLabel('Sub Unit', unit);
  }

  search(): void {
    cy.contains(this.panel + ' button', 'Search').click();
  }

  reset(): void {
    cy.contains(this.panel + ' button', 'Reset').click();
  }

  clickAdd(): void {
    cy.get(this.addButton).contains('Add').click();
  }

  get results(): Table {
    return this.table;
  }
}
export default new EmployeeListPage();