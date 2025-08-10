# Cypress TypeScript POM Framework

Automated testing framework built with **Cypress**, **TypeScript**, and **Page Object Model (POM)** for the [OrangeHRM](https://opensource-demo.orangehrmlive.com/) demo application.

This framework is designed to be **scalable, maintainable, and reusable**, supporting different testing needs such as UI testing, data-driven testing, and reusable test components.

---

## Features

- **TypeScript** for type safety and better code maintainability
- **Page Object Model (POM)** for cleaner and reusable test structure
- **Custom Cypress Commands** for common actions
- **Fixtures** for storing test data and credentials
- **Reusable Selectors & Locators** for UI elements
- **Data-driven testing** with fixtures
- **Session management** to speed up login and reduce repeated actions
- **Parameterized methods** in Page Objects
- **Base page utilities** for common actions across tests

---

## Project Structure (high-level)

```
cypress/
  ├── e2e/                # Test suites
  ├── fixtures/           # Test data (e.g., users, config)
  ├── pages/              # Page Object Models
  ├── support/            # Commands, global config, hooks
  ├── tsconfig.json       # TypeScript configuration
  └── cypress.config.ts   # Cypress configuration
```

---

## Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Tests in UI Mode
```bash
npx cypress open
```

### 3. Run Tests in Headless Mode
```bash
npx cypress run
```

---

## Example Test

```typescript
import LoginPage from '@pages/LoginPage';

describe('Login Tests', () => {
  it('should log in as Admin using fixture data', () => {
    cy.fixture('users/admin').then(({ username, password }) => {
      LoginPage.loginAs(username, password);
      cy.url().should('include', '/dashboard');
    });
  });
});
```

