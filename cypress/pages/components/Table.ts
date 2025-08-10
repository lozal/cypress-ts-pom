export default class Table {
  private readonly rows = '.oxd-table-body .oxd-table-card';
  private readonly cell = '.oxd-table-row .oxd-table-cell';
  private readonly pagination = '.oxd-pagination';

  expectRowsCountAtLeast(n: number): void {
    cy.get(this.rows).should('have.length.at.least', n);
  }

  expectNoResults(): void {
    cy.contains('.orangehrm-horizontal-padding', 'No Records Found').should('be.visible');
  }

  nthCell(rowIndex: number, colIndex: number) {
    return cy.get(this.rows).eq(rowIndex).find(this.cell).eq(colIndex);
  }

  clickEditInRowContaining(text: string): void {
    cy.get(this.rows)
      .contains('.oxd-table-cell', text)
      .closest('.oxd-table-card')
      .find('i.bi-pencil-fill')        // Edit icon
      .closest('button')
      .click({ force: true });
  }

  nextPage(): void {
    cy.get(this.pagination).contains('button', 'Next').click();
  }
}