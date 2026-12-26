class HomePage {
  constructor(page) {
    this.page = page;
    this.htmlTag = page.locator('html');

    // Navigation
    this.tripsTab = page.locator('#modeCustomerBtn');
    this.toolsTab = page.locator('#modeToolsBtn');
    this.blogsTab = page.locator('#modeBlogsBtn');

    // Utility controls
    this.themeToggleBtn = page.locator('#themeToggleBtn');
    this.langSelect = page.locator('#langSelect');
    this.loginBtn = page.locator('#headerLoginBtn');
    this.accountBtn = page.locator('#headerAccountBtn');

    // Chatbot
    this.chatToggleBtn = page.locator('#chatToggleBtn');
    this.chatDrawer = page.locator('#chatDrawer');
    this.chatInput = page.locator('#chatInput');
    this.chatForm = page.locator('#chatForm');
    this.chatMessages = page.locator('#chatMessages');
    this.chatCloseBtn = page.locator('#chatCloseBtn');

    // Toasts & Modals
    this.toastStack = page.locator('#toastStack');
    this.modalOverlay = page.locator('#modalOverlay');
    this.modalCard = page.locator('#modalCard');

    // Footer
    this.footerResetDemoBtn = page.locator('#footerResetDemoBtn');
  }

  async goto() {
    await this.page.goto('/index.html');
  }

  async toggleTheme() {
    await this.themeToggleBtn.click();
  }

  async setLanguage(langCode) {
    await this.langSelect.selectOption(langCode);
  }

  async openChat() {
    await this.chatToggleBtn.click();
    // Wait for the slide-up animation to complete
    await this.chatDrawer.waitFor({ state: 'visible' });
  }

  async sendMessageInChat(message) {
    await this.chatInput.fill(message);
    await this.chatForm.locator('button[type="submit"]').click();
  }

  async closeChat() {
    await this.chatCloseBtn.click();
  }

  async resetDemoData() {
    // Handle the browser confirmation dialog that might appear
    this.page.once('dialog', dialog => dialog.accept());
    await this.footerResetDemoBtn.click();
  }
}

module.exports = { HomePage };
