const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pom/HomePage');

test.describe('Home Page E2E Tests', () => {
  let homePage;

  test.beforeEach(async ({ page }) => {
    // Clear localStorage before each test to ensure a clean state
    await page.addInitScript(() => window.localStorage.clear());

    homePage = new HomePage(page);
    await homePage.goto();
  });

  test('should verify global navigation and layout tabs', async ({ page }) => {
    await expect(homePage.tripsTab).toBeVisible();
    await expect(homePage.toolsTab).toBeVisible();
    await expect(homePage.blogsTab).toBeVisible();
  });

  test('should toggle dark/light theme correctly', async ({ page }) => {
    // Initially should not have dark theme
    await expect(homePage.htmlTag).not.toHaveClass(/dark/);

    // Toggle on
    await homePage.toggleTheme();
    await expect(homePage.htmlTag).toHaveClass(/dark/);

    // Toggle off
    await homePage.toggleTheme();
    await expect(homePage.htmlTag).not.toHaveClass(/dark/);
  });

  test('should change language selection', async ({ page }) => {
    await homePage.setLanguage('hi');
    await expect(homePage.langSelect).toHaveValue('hi');
  });

  test('should interact with AI Chatbot drawer', async ({ page }) => {
    // Open chat
    await homePage.openChat();
    await expect(homePage.chatDrawer).toBeVisible();

    // Send a message
    const testMessage = 'Hello Tasya, I need help with booking.';
    await homePage.sendMessageInChat(testMessage);

    // Verify the message appears in the chat log
    await expect(homePage.chatMessages).toContainText(testMessage);

    // Close chat
    await homePage.closeChat();
    // Wait for the drawer to be hidden
    await expect(homePage.chatDrawer).not.toBeVisible();
  });

  test('should redirect to login page when clicking login button', async ({ page }) => {
    await homePage.loginBtn.click();
    await expect(page).toHaveURL(/.*login\.html/);
  });

  test('should render authenticated view when user state is present in localStorage', async ({ page }) => {
    // Manually set a mock user in localStorage
    await page.evaluate(() => {
      localStorage.setItem('tasya_user', JSON.stringify({ name: 'Test User', email: 'test@example.com' }));
    });

    // Reload the page to apply localStorage
    await homePage.goto();

    // Login button should be hidden, Account button should be visible
    await expect(homePage.loginBtn).not.toBeVisible();
    await expect(homePage.accountBtn).toBeVisible();
  });
});
