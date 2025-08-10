import { LoginPage, Sidebar, AdminPage, UserManagementPage, BasePage } from '@pages';

describe('Admin Users - filter by role and status', () => {
  beforeEach(() => {
    // Login as Admin and navigate to Admin > User Management
    LoginPage.visit();
    LoginPage.loginAsAdmin();
    Sidebar.openModule('Admin');
    AdminPage.openUsers();
  });

  afterEach(() => BasePage.logout());

  it('filters by User Role: Admin and Status: Enabled', () => {
    UserManagementPage.selectUserRole('Admin');
    UserManagementPage.selectStatus('Enabled');
    UserManagementPage.clickSearch();

    // Verify that at least one row is displayed in the results table
    UserManagementPage.results.expectRowsCountAtLeast(1);

    // Verify that "Records Found" count is greater than 0
    UserManagementPage.verifyRecordsFoundGreaterThanZero();
  });
});