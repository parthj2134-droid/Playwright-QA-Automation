
import { test, expect } from '@playwright/test';

test('Facebook login form should handle empty fields', async ({ page }) => {

    // Open Facebook
    await page.goto('https://www.facebook.com/');

    // Identify email field
    const emailField = page.getByRole('textbox', {
        name: 'Email address or mobile number'
    });

    // Identify password field
    const passwordField = page.getByRole('textbox', {
        name: 'Password'
    });

    // Keep both fields empty
    await emailField.fill('');
    await passwordField.fill('jhjhjkhjhjkhh');

    // Verify both fields are empty
    await expect(emailField).toHaveValue('');
    await expect(passwordField).toHaveValue('');

    console.log('Empty field test passed!');
});
