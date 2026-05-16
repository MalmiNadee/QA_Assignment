const { test, expect } = require('@playwright/test');

// Positive Test Case: Submit contact form with valid data
test('Contact Us Form Submission Test', async ({ page }) => {
    
  //Open Website
  await page.goto('https://safora.se/en/', { waitUntil: 'domcontentloaded' });

  // Navigate to the Contact Us page
  const contactLink = page.getByRole('link', { name: 'Contact Us' }).first();
  await contactLink.click();
  
  // Wait for form fields to load instead of URL change
  await page.getByRole('textbox', { name: 'Your Name' }).waitFor({ timeout: 10000 });

  // Fill the contact form fields
  const nameField = page.getByRole('textbox', { name: 'Your Name' });
  const emailField = page.getByRole('textbox', { name: 'Email Address' });
  const messageField = page.getByRole('textbox', { name: 'Your Message' });
  const submitButton = page.getByRole('button', { name: /send message/i });

  // Check fields are visible
  await expect(nameField).toBeVisible();
  await expect(emailField).toBeVisible();
  await expect(messageField).toBeVisible();

  // Enter valid data
  await nameField.fill('John Doe');
  await emailField.fill('john@gmail.com');
  await messageField.fill('This is a QA automation test message.');

  // Verify entered values
  await expect(nameField).toHaveValue('John Doe');
  await expect(emailField).toHaveValue('john@gmail.com');
  await expect(messageField).toHaveValue('This is a QA automation test message.');
    
  // Check Submit button is enabled
  await expect(submitButton).toBeEnabled();

  // Submit form
  await submitButton.click();

  // Verify form fields still visible after submission
  await expect(nameField).toBeVisible();
});

// Negative Test Case: Submit empty form and check validation
test('Empty Contact Form Validation', async ({ page }) => {
  
  // Open website
  await page.goto('https://safora.se/en/', { waitUntil: 'domcontentloaded' });

  // Navigate to Contact Us page
  const contactLink = page.getByRole('link', { name: 'Contact Us' }).first();
  await contactLink.click();
  
  // Wait for form to load
  await page.getByRole('textbox', { name: 'Your Name' }).waitFor({ timeout: 10000 });

  // Locate submit button
  const submitButton = page.getByRole('button', { name: /send message/i });
  
  // Check button is visible
  await expect(submitButton).toBeVisible();

  // Click submit without filling the form
  await submitButton.click();

  // Check validation - name field should still be empty
  const nameField = page.getByRole('textbox', { name: 'Your Name' });
  await expect(nameField).toBeVisible();
  await expect(nameField).toHaveValue('');

});