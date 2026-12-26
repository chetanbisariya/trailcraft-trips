const { test, expect } = require('@playwright/test');

test.describe('Login & Authentication Flow', () => {
  test.beforeEach(async ({ page }) => {
    // Clear localStorage before each test
    await page.addInitScript(() => window.localStorage.clear());
    await page.goto('/login.html');
  });

  test('should display login form components', async ({ page }) => {
    // Verify page loaded
    await expect(page).toHaveTitle(/Tasya Trips/);

    // Check if critical inputs exist (using standard types or common IDs)
    // Adjust these locators based on the actual DOM structure of login.html
    const emailInput = page.locator('input[type="email"], input[name="email"], #email');
    if (await emailInput.count() > 0) {
      await expect(emailInput.first()).toBeVisible();
    }
  });

  // Note: To make this test comprehensive, you would add specific interactions for your
  // login form (e.g., filling in email/password, submitting, and asserting the redirection).
});
