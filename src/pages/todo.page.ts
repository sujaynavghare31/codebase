import { Page, Locator } from '@playwright/test';
import { BasePage } from './base.page';

export class TodoPage extends BasePage {
  readonly todoInput: Locator;
  readonly todoItems: Locator;

  constructor(page: Page) {
    super(page);
    this.todoInput = page.locator('.new-todo');
    this.todoItems = page.locator('.todo-list li');
  }

  async addNewTodo(taskName: string) {
    await this.typeAction(this.todoInput, taskName);
    await this.todoInput.press('Enter');
  }

  async getTodoTexts(): Promise<string[]> {
    return await this.todoItems.allTextContents();
  }
}