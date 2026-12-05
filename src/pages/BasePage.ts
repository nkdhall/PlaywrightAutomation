import {Locator, Page, test} from '@playwright/test'


export class BasePage
{

    //Protected so that only the classed which extend basepage can use this
protected readonly page:Page
protected readonly logo:Locator

constructor(page:Page)
{
    this.page= page;
    this.logo =page.locator('img');
}
}