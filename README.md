Asana Project Management – Automated Testing Framework

Project Overview

This project demonstrates the development of an automated end-to-end testing framework using JavaScript and Playwright to validate functionality within an Asana-style project management application.

The framework uses a data-driven testing approach to execute multiple test scenarios efficiently while minimizing code duplication. Test scenarios are maintained in an external JSON file, while reusable functions handle application navigation and test validation.

The primary objective is to demonstrate practical experience with browser automation, test organization, reusable code, and scalable testing practices.

Technologies Used

JavaScript – Primary programming language.

Playwright – End-to-end browser automation and testing framework.

Node.js / npm – JavaScript runtime and package management.

JSON – External test data storage.

Git / GitHub – Version control and project hosting.

GitHub Actions – Workflow configuration for automated testing.

Directory Descriptions

Directory / File

Purpose

data/

Stores external JSON test scenarios.

pages/

Contains reusable application interaction and validation functions.

tests/

Contains Playwright test specifications.

.github/workflows/

Contains the GitHub Actions workflow configuration.

playwright.config.js

Defines browser, reporting, and test execution settings.

package.json

Defines project dependencies and scripts.

Automated Test Scenarios

The framework validates six task scenarios across two application projects: Web Application and Mobile Application.

#

Project

Task

Expected Status

Tags

1

Web Application

Implement user authentication

To Do

Feature, High Priority

2

Web Application

Fix navigation bug

To Do

Bug

3

Web Application

Design system updates

In Progress

Design

4

Mobile Application

Push notification system

To Do

Feature

5

Mobile Application

Offline mode

In Progress

Feature, High Priority

6

Mobile Application

App icon design

Done

Design

In addition to task validation, a separate login test verifies successful authentication.

Validation Objectives

The automated tests verify:

Successful application login.

Navigation to the appropriate project.

Presence of the expected task.

Placement of each task within its designated status column.

Presence of all expected task tags.

Data-Driven Testing Approach

Test scenarios are maintained in data/testData.json rather than being individually hardcoded into separate test functions.

The test suite iterates through the JSON data and dynamically generates a Playwright test for each scenario.

This approach provides several advantages:

Reduces repetitive test code.

Separates test data from test logic.

Simplifies maintenance and updates.

Makes it easier to expand test coverage by adding new scenarios.

Reusable functions in the pages/ directory centralize application navigation, authentication, and task validation.

Installation and Setup

Prerequisites

Node.js and npm installed.

Git installed.

Access to the demo application.

1. Clone the Repository

git clone https://github.com/cone-23/Conner_Asana-Playwright-Tests.git

2. Navigate to the Project Directory

cd Conner_Asana-Playwright-Tests

3. Install Dependencies

npm install

4. Install Playwright Browsers

npx playwright install

Running the Tests

Execute the complete test suite:

npx playwright test

Run tests with the browser visible:

npx playwright test --headed

Run only the login test:

npx playwright test tests/login.spec.js

Run only the task validation scenarios:

npx playwright test tests/tasks.spec.js

Test Reporting

The framework is configured to generate an HTML report after test execution.

To view the report:

npx playwright show-report

Additional test execution settings include:

Chromium browser execution.

Sequential test execution.

Automatic screenshots when tests fail.

Trace retention when tests fail.

Application Under Test

Demo Application: https://create-asana-like-pr-39y5.bolt.host/

The project uses the demo application's provided test credentials. These credentials are intended only for the demonstration environment and should not be reused for other applications.

Project Outcome

Successfully developed and executed a reusable, data-driven Playwright testing framework covering authentication, project navigation, and task validation.

The six data-driven task scenarios and independent login test completed successfully during local testing.

This project demonstrates practical application of browser automation, JavaScript programming, reusable test architecture, JSON-based test management, and version control.
