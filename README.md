# Playwright E2E & API Automation Framework (TypeScript)

Automated Testing portfolio demonstrating enterprise-grade UI and API test automation using **Playwright** and **TypeScript** with the **Page Object Model (POM)** design pattern.

## Key Features
- **Page Object Model (POM):** Modularized page locators and actions (`LoginPage`, `InventoryPage`, `CheckoutPage`) for high maintainability.
- **End-to-End (E2E) UI Flows:** Full transaction validation from authentication to checkout completion.
- **REST API Validation:** Direct HTTP status code and JSON schema assertions using Playwright's built-in `APIRequestContext`.
- **CI/CD Ready:** Pre-configured GitHub Actions workflow for automated regression runs.
- **HTML Reporting & Tracing:** Built-in test execution reports with step-by-step screenshots and trace debugging.

## Project Structure
```text
├── pages/                  # Page Object classes & element locators
├── tests/                  # UI E2E and API integration test specs
├── .github/workflows/      # CI/CD pipeline configuration
└── playwright.config.ts    # Global test runner & browser settings