import {test , Locator,Page} from '@playwright/test'
import {BasePage} from '../pages/BasePage.js'

export class searchresults extends BasePage
{

    private readonly resultheader:Locator
    private readonly searchresults:Locator

    constructor(page: Page){
        super(page);
        this.resultheader =page.locator("h1");
        this.searchresults = page.locator("div.product-thumb");

    }


    async getSearchResultsPageHeader():Promise<string>
    {
        return await this.resultheader.innerText();
    }

    async getSearchResultsCount():Promise<number>

    {
       return await this.searchresults.count();
    }

    async clickProduct(prodname:string):Promise<void>
    {
         let prodlink:Locator = this.page.getByRole('link',{name:prodname,exact:true}).first();
        
       //let prodlink:Locator = this.page.locator(`//h4/a[text()='${prodname}']`).first();
        console.log(`Click on ${prodname}`);
        //this.page.waitForTimeout(5000);
            await prodlink.click();

       // this.page.waitForTimeout(5000);
    }

}