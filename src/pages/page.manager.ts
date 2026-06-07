import { Page } from '@playwright/test';
import { loginPage } from './loginPage';
import { TodoPage } from './todo.page';
// Import other pages here...

export class PageManager {
  private readonly page: Page;
  private readonly _loginPage: loginPage;
  private readonly _todoPage: TodoPage;

  constructor(page: Page) {
    this.page = page;
    this._loginPage = new loginPage(this.page);
    this._todoPage = new TodoPage(this.page);
  }

  public get login() {
    return this._loginPage;
  }

  public get todo() {
    return this._todoPage;
  }
}