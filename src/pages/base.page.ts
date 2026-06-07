import { Page, Locator } from '@playwright/test';
import { logger } from '../utils/logger';

export class BasePage {
  constructor(protected page: Page) {}

  async navigateTo(url: string) {
    logger.info(`Navigating to: ${url}`);
    await this.page.goto(url);
  }

  // Wrapper with integrated logging and dynamic custom timeouts
  async clickAction(locator: Locator, customTimeout?: number) {
    logger.info(`Clicking element`);
    await locator.click({ timeout: customTimeout || 5000 });
  }

  async typeAction(locator: Locator, text: string) {
    logger.info(`Typing text: ${text}`);
    await locator.fill(text);
  }
}