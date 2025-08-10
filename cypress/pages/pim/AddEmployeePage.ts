class AddEmployeePage {
  private readonly firstName = 'input[name="firstName"]';
  private readonly middleName = 'input[name="middleName"]';
  private readonly lastName = 'input[name="lastName"]';
  private readonly saveBtn = 'button[type="submit"]';

  // empIdInput() {
  //   return cy.contains('label', 'Employee Id').parent().find('input');
  // }

  // Find the "Employee Id" label, go up to the grouping container, then find the input
  empIdInput() {
    return cy.contains('label', /^Employee Id$/)
      .closest('.oxd-input-group')
      .find('input');
  }

  fillName(first: string, last: string, middle?: string): void {
    cy.get(this.firstName).clear().type(first);
    if (middle) cy.get(this.middleName).clear().type(middle);
    cy.get(this.lastName).clear().type(last);
  }

  setEmployeeId(id: string): void {
    this.empIdInput().clear().type(id);
  }

  save(): void {
    cy.get(this.saveBtn).click();
  }
}
export default new AddEmployeePage();