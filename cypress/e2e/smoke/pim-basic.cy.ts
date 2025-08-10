import { BasePage, Sidebar, EmployeeListPage, AddEmployeePage, PersonalDetailsPage, Header } from '@pages';
import { getRandomFirstName, getRandomLastName, generateEmployeeId } from '@utils';

describe('PIM: create then search by ID', () => {
  beforeEach(() => {
    cy.login('Admin', 'admin123');
    Sidebar.openModule('PIM');
  });

  it('creates an employee and then finds record by ID', () => {
    // Create
    EmployeeListPage.clickAdd();
    const first = getRandomFirstName();
    const last = getRandomLastName();
    const id = generateEmployeeId();

    AddEmployeePage.fillName(first, last);
    AddEmployeePage.setEmployeeId(id);
    AddEmployeePage.save();
    PersonalDetailsPage.assertLoaded();

    // Search by the same ID
    Sidebar.openModule('PIM');
    EmployeeListPage.typeEmployeeId(id);
    EmployeeListPage.search();
    EmployeeListPage.results.expectRowsCountAtLeast(1);
    EmployeeListPage.results.clickEditInRowContaining(id);
    PersonalDetailsPage.assertLoaded();
  });

  afterEach(() => BasePage.logout());
});