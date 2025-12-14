import { expect } from '@playwright/test';

const LoginPage = (page)=> {

    const username_locator = page.locator('//input[@placeholder="Username"]');
    const password_locator = page.locator('//input[@placeholder="Password"]');
    const login_button_locator = page.getByRole("button", {name : "Login"});
    const error_message_locator = page.locator('//div[@class="error-message-container"]');


    const weburl = async () =>  {
        
        await page.goto('https://www.saucedemo.com/');

        await expect(page).toHaveURL("https://www.saucedemo.com/");
    }

    const login = async (username, password) => {
        
        await weburl();
        await username_locator.fill(username);
        await password_locator.fill(password);
        await login_button_locator.click();

        await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");

    };

    const getErrorText = async() => {
        return page.locator(error_message_locator).innerText();
    }

    return {
        weburl,
        login,
        getErrorText
    }
}
export default LoginPage;
