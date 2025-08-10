class Sidebar {
  private readonly container = 'aside.oxd-sidepanel';
  private readonly menuItem = 'a.oxd-main-menu-item';

  openModule(module: 'Admin' | 'PIM' | 'Leave' | 'Time' | 'Recruitment', opts: { timeout?: number } = {}): void {
    const t = opts.timeout ?? 2000;
    const targets: Record<typeof module, string> = {
      Admin: '/admin',
      PIM: '/pim',
      Leave: '/leave',
      Time: '/time',
      Recruitment: '/recruitment'
    };

    // If we're not on an app page yet (e.g., after login redirect),
    // go to dashboard to ensure the side panel exists.
    cy.location('pathname', { timeout: t }).then((path) => {
      if (!path.includes('/dashboard')) {
        cy.visit('dashboard/index');
      }
    });

    // Wait for the app shell and side panel to be present
    cy.get(this.container, { timeout: t }).should('exist');

    // Click the module in the side panel (works whether collapsed or expanded)
    cy.contains(this.menuItem, new RegExp(`^${module}$`, 'i'), { timeout: t })
      .should('exist')
      .click({ force: true });

    // Verify navigation by URL fragment
    cy.url({ timeout: t }).should('include', targets[module]);
  }

}
export default new Sidebar();