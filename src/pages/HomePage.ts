import { Page, Locator} from '@playwright/test';
import { BasePage } from './BasePage.js';


export class HomePage extends BasePage
{

private readonly headers:Locator
private readonly logoutLink:Locator
private readonly searchIcon:Locator
private readonly searchBar:Locator

constructor(page:Page)
{
    super(page);
    this.headers=page.locator("//h2");
    this.logoutLink=page.locator("//div[@class='list-group mb-3']/a[14]");
    this.searchIcon=page.locator("//button[@type='submit']");
    this.searchBar=page.locator("//input[@type='text']");

}

async getHomePageTitle():Promise<string>
{
    return await this.page.title();
}

async getPageHeaders():Promise<string[]>
{
    let headerslist:string[] = await this.headers.allInnerTexts();
    return headerslist;
}


async isLogOutLinkAvailable()
{
    return  await this.logoutLink.isVisible();
}

async dosearch(searchstring:string)
{
    console.log(`Searching for the product : ${searchstring}`);
    await this.searchBar.fill(searchstring);
    await this.searchIcon.click();
}

}