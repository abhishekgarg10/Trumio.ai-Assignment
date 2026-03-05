# Playwright Automation Assessment

## Overview

This project contains **UI and API automation tests** built using **Playwright with JavaScript**.

The automation framework validates:

* **OrangeHRM UI workflows** (Employee management)
* **Swagger Petstore APIs**

The framework follows **Page Object Model (POM)** for UI tests and structured API testing using Playwright's request fixture.

---

# Tech Stack

* Playwright
* JavaScript
* Node.js
* Playwright Test Runner
* REST API Testing

---

# Project Structure

```
playwright-orangehrm
│
├── pages
│   ├── DashboardPage.js
│   ├── LoginPage.js
│   └── PIMPage.js
│
├── tests
│   ├── ui
│   │   └── employee.spec.js
│   │
│   └── api
│       └── petstore.spec.js
│
├── utils
│   └── testData.js
│
├── playwright-report
├── test-results
│
├── playwright.config.js
├── package.json
└── README.md
```

---

# UI Automation (OrangeHRM)

The following employee management workflows are automated:

### Employee CRUD Workflow

* Login to OrangeHRM
* Navigate to PIM module
* Add new employee
* Search employee
* Edit employee details
* Delete employee

UI tests are implemented using **Page Object Model (POM)** to improve maintainability and readability.

---

# API Automation (Swagger Petstore)

### Pet Endpoints

* Add new pet
* Find pet by ID
* Update pet
* Delete pet

### Store Endpoints

* Place an order
* Find purchase order by ID
* Delete purchase order

Unique IDs are generated dynamically during test execution.

---

# Prerequisites

Make sure the following are installed:

* Node.js
* npm
* Playwright

---

# Installation

Clone the repository

```
git clone <your-repository-url>
```

Navigate to the project directory

```
cd playwright-orangehrm
```

Install dependencies

```
npm install
```

Install Playwright browsers

```
npx playwright install
```

---

# Running Tests

Run all tests

```
npx playwright test
```

Run UI tests

```
npx playwright test tests/ui
```

Run API tests

```
npx playwright test tests/api
```

---

# Test Reports

Playwright generates an **HTML test report** automatically.

To open the report:

```
npx playwright show-report
```

---

# Key Features

* Page Object Model (POM) implementation
* UI and API test automation
* Dynamic test data generation
* Playwright HTML reporting
* Organized test structure

---

# Author

Abhishek Garg
QA Automation Engineer / SDET
