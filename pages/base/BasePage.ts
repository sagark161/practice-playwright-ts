import { Page } from '@playwright/test';
import { CommonElements } from './CommonElements';
import { UI_TEXT } from '../../constants/CommonText'

export class BasePage {

    readonly page: Page;
    readonly common: CommonElements;

    constructor(page: Page) {

        this.page = page;

        this.common = new CommonElements(page);
    }
}