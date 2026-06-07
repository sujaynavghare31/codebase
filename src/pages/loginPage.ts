import { Page, Locator } from '@playwright/test';

export class loginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.getByLabel('Username');
    this.passwordInput = page.getByLabel('Password');
    this.submitButton = page.getByRole('button').filter({ hasText: 'Submit' });
  }

  async navigate() 
  {
    await this.page.goto('https://practicetestautomation.com/practice-test-login/');
  }

  async login(user: string, pass: string) 
  {
    await this.usernameInput.fill(user);
    await this.passwordInput.fill(pass);
    await this.submitButton.click();
  }
}