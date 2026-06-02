import {test as base, expect, Page} from '@playwright/test';

type MyFixture = {
    loggedInPage : Page
}

export const test = base.extend<MyFixture>({
    loggedInPage : async ({page}, use) =>{
        await page.goto('https://practice.expandtesting.com/login');
        await page.fill('#username', 'practice');
        await page.fill('#password', 'SuperSecretPassword!');
        // await page.getByRole('button',{name : 'submit-login'}).click();
        await page.locator('#submit-login').click();
        await expect(page.locator('#flash>b')).toHaveText('You logged into a secure area!');

        await use(page);
        
        await page.getByText(' Logout', {exact: true}).click();
    }
});

export {expect} from '@playwright/test';