import { APIRequestContext } from '@playwright/test';
import { logger } from '../utils/logger';

export class CustomApiClient {
  constructor(private request: APIRequestContext) {}

  async createTaskViaApi(taskName: string) {
    logger.info(`[API Lib] Seed task via backend: ${taskName}`);
    const response = await this.request.post('https://demo.playwright.dev/todomvc/api/todos', {
      data: { title: taskName, completed: false }
    });
    return response.ok();
  }
}