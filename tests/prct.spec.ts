import { test, expect } from '../src/fixtures/base.fixture'; 
import { UserDAO } from '../src/dao/user.dao';
import { logger } from '../src/utils/logger';
import { loginPage } from '../src/pages/loginPage';


//npx playwright test -g "CT001"
//npx playwright test tests/prct.spec.ts
//npx playwright test tests/prct.spec.ts --headed

test('Framework Test via Page Manager', async ({ pm, page }) => {
  const credentials = UserDAO.getTestUser();

  await page.goto('/'); 
  
  // Verify we are actually on Google
  console.log("Current Page:", await page.title());
  // Accessing login through the manager
  await pm.login.navigate();
  await pm.login.login(credentials.username, credentials.password);

  await expect(page).toHaveURL(/.*logged-in-successfully/);
});