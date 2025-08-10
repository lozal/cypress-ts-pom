import { LoginPage, Sidebar, BasePage } from '@pages';

describe('Sidebar navigation smoke', () => {
  beforeEach(() => {
    LoginPage.visit();
    LoginPage.loginAsAdmin();
  });

  afterEach(() => BasePage.logout());

  it('opens PIM', () => {
    Sidebar.openModule('PIM');
    BasePage.expectHeader('Employee Information');
  });

  it('opens Admin', () => {
    Sidebar.openModule('Admin');
    BasePage.expectHeader('User Management');
  });

  it('opens Leave', () => {
    Sidebar.openModule('Leave');
    BasePage.expectHeader('Leave List');
  });
});