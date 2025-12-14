import { test } from '@playwright/test';
import LoginPage from "../pages/LoginPage.js";

test.describe('Verify all the test on the login page', () => {
  
  let loginpageobject;
  
  test.beforeEach(async ({ page }) => {
    loginpageobject = LoginPage(page);
  });

  test('Verify that user is able to redirect on the login page', async () => {
    
    await loginpageobject.weburl();
  });

  test('Verify that user is able to login into the swag labs', async () => {
    
    await loginpageobject.login("standard_user", "secret_sauce");
  });
  
  
});
