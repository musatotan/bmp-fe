/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
/// <reference types="cypress" />

// Custom commands for BMP Frontend testing

// Type definitions for registration data
interface RegistrationData {
  name: string;
  company: string;
  mobile_phone: string;
  email_address: string;
  postcode: string;
  pay_later?: boolean;
  pay_now?: boolean;
}

// Extend Cypress Chainable interface
declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Cypress {
    interface Chainable {
      /**
       * Fill the registration form with test data
       */
      fillRegistrationForm(
        data: RegistrationData
      ): Chainable<JQuery<HTMLElement>>;

      /**
       * Wait for Redux state to stabilize
       */
      waitForRedux(): Chainable<JQuery<HTMLElement>>;

      /**
       * Clear all Redux cache and localStorage
       */
      clearAppState(): Chainable<JQuery<HTMLElement>>;

      /**
       * Login as test user (for protected routes in future)
       */
      loginAsTestUser(): Chainable<JQuery<HTMLElement>>;
    }
  }
}

// Registration form helper command
Cypress.Commands.add("fillRegistrationForm", (data) => {
  cy.get('[data-testid="name-input"]').type(data.name);
  cy.get('[data-testid="company-input"]').type(data.company);
  cy.get('[data-testid="mobile_phone-input"]').type(data.mobile_phone);
  cy.get('[data-testid="email_address-input"]').type(data.email_address);
  cy.get('[data-testid="postcode-input"]').type(data.postcode);

  if (data.pay_later) {
    cy.get('[data-testid="pay_later-checkbox"]').click({ force: true });
  }

  if (data.pay_now) {
    cy.get('[data-testid="pay_now-checkbox"]').click({ force: true });
  }
});

// Redux state helper
Cypress.Commands.add("waitForRedux", () => {
  // Wait for any pending Redux actions to complete
  cy.window().its("store").should("exist");
  cy.wait(100); // Small delay for state to stabilize
});

// Clear app state
Cypress.Commands.add("clearAppState", () => {
  cy.window().then((win) => {
    win.localStorage.clear();
    win.sessionStorage.clear();
  });
});

// Test user login (for future use)
Cypress.Commands.add("loginAsTestUser", () => {
  // Future implementation for protected routes
  cy.log("Test user login - placeholder for future auth system");
});
