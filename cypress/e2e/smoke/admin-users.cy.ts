import { BasePage, Sidebar, AdminPage, UserManagementPage } from '@pages';

describe('Admin -> System Users', () => {
  beforeEach(() => {
    cy.login('Admin', 'admin123');
    Sidebar.openModule('Admin');
  });

  it('Filter by role and status', () => {
    UserManagementPage.selectUserRole('Admin');
    UserManagementPage.selectStatus('Enabled');
    UserManagementPage.clickSearch();
    UserManagementPage.results.expectRowsCountAtLeast(1);
  });

  afterEach(() => BasePage.logout());
});