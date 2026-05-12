import { Locator, Page } from '@playwright/test';

export class CommonElements{
    readonly page : Page;
    
    constructor(page: Page){
        this.page = page;
    }

    button(buttonName : string) : Locator {
        return this.page.getByRole('button', {name : buttonName});
    }

    async clickButton(buttonName : string){
        await this.button(buttonName).click();
    }
}