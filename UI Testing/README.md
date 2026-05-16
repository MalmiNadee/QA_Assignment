## K Rangana Malmi Nadee - QA Assignment

## Project Overview
This project contains automated UI tests for the Safora Contact Us form using Playwright. The tests validate form submission and field validation behavior.

## Test Cases
1. **Contact Us Form Submission Test** - Verifies form submission with valid data
   - Navigates to Contact page
   - Fills all required fields (Name, Email, Message)
   - Submits the form
   - Validates form fields remain visible

2. **Empty Contact Form Validation** - Verifies form validation for empty fields
   - Navigates to Contact page
   - Attempts submission without filling required fields
   - Validates empty field state
   - Confirms form remains on page after submission attempt

### Installation
```bash
npm install
npx playwright install
```

### Run Tests
```bash
npx playwright test
```

## Test Results Status - Both tests passing

## Generate Report
```bash
npx playwright show-report
```

To view Report --> Visit http://localhost:9323
