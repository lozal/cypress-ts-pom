// Minimal helper for OrangeHRM dropdowns (oxd-select)

class Select {
  // Open the dropdown tied to a specific label
  openByLabel(label: string): void {
    cy.contains('label', new RegExp(`^${label}$`, 'i'))
      .closest('.oxd-input-group')
      .find('.oxd-select-text')
      .should('exist')
      .click({ force: true });

    cy.get('.oxd-select-dropdown').should('exist');
  }

  // Pick an option by exact (case-insensitive) text and wait until dropdown closes
  choose(optionText: string): void {
    cy.get('.oxd-select-dropdown')
      .contains('.oxd-select-option', new RegExp(`^${this.escape(optionText)}$`, 'i'))
      .scrollIntoView()
      .click({ force: true });

    cy.get('.oxd-select-dropdown').should('not.exist');
  }

  // One-liner: open dropdown for label and choose the option
  chooseByLabel(label: string, optionText: string): void {
    this.openByLabel(label);
    this.choose(optionText);
  }

  // Assert the selected value shown in the collapsed control
  assertSelected(label: string, expectedText: string): void {
    cy.contains('.oxd-input-group', new RegExp(`^${label}$`, 'i'))
      .find('.oxd-select-text')
      .should('contain.text', expectedText);
  }

  // Escape regex specials in option text
  private escape(s: string): string {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }
}

export default new Select();