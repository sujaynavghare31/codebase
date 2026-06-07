import { test as base } from '@playwright/test';
import { PageManager } from '../pages/page.manager';
import { UserDAO } from '../dao/user.dao';
import { logger } from '../utils/logger';

// 1. Define the types for all your custom fixtures
type MyFixtures = {
  pm: PageManager;
  userDao: UserDAO;
};

// 2. Extend the base test to include your custom logic
export const test = base.extend<MyFixtures>({
  
  // This fixture initializes the PageManager for every test
  pm: async ({ page }, use) => {
    const pm = new PageManager(page);
    await use(pm);
  },

  // This fixture provides access to your Data Access Object
  userDao: async ({}, use) => {
    const dao = new UserDAO();
    await use(dao);
  }
});

// 3. Export 'expect' so you can import everything from one place in your specs
export { expect } from '@playwright/test';
