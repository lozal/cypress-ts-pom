import { BasePage, Sidebar, LoginPage, Header } from '@pages';

describe('Valid Login Test Suite', () => {
  
    beforeEach(() => {
      LoginPage.visit();
    });
  
    afterEach(() => {
      BasePage.logout();
    });
  
  it('logs in with valid credentials', () => {
    LoginPage.loginAs('Admin', 'admin123');
    LoginPage.verifySuccessfulLogin();
  });

});

describe('Invalid Login Test Suite', () => {
  
    beforeEach(() => {
      LoginPage.visit();
    });
  
    it('logs in with wrong password', () => {
    LoginPage.loginAs('Admin', 'wrongpassword');
    LoginPage.verifyLoginError();
  });

});
