import { test, Locator, Page} from '@playwright/test'
import { BasePage } from './BasePage.js'


export class Prodinfo extends BasePage
{
 private readonly prodheader:Locator;
 private readonly prodImage:Locator;
 private readonly prodMetaData:Locator;
 private readonly prodPrice:Locator;
private readonly map:Map<string,string>;

constructor(page:Page)
{
    super(page);

    this.prodheader=this.page.locator("h1");
    this.prodImage=this.page.locator("//div[@class='image magnific-popup']//img");
    this.prodMetaData=this.page.locator("//div[@class='col-sm']//ul[@class='list-unstyled'][1]//li");
    this.prodPrice=this.page.locator("//h2[1]/span");
    this.map=new Map<string,string>();

}

async getprodheader():Promise<string>{

    return await this.prodheader.innerText();

}

async getProdImgCount():Promise<number>
{
    await this.prodImage.first().waitFor({state:'visible'});

    return await this.prodImage.count();
}

async getProdMetaData()
{
    await this.prodMetaData.first().waitFor({state:'visible'});

    let metainfo = await this.prodMetaData.allInnerTexts();
    for(let data of metainfo)
    {
        let meta = data.split(":");
        let metakey = meta[0].trim();
        let metavalue = meta[1].trim();

        this.map.set(metakey,metavalue);
    }
}

async getProdPrice()
 {
    let priceinfo=await this.prodPrice.innerText();
    this.map.set("Product Price",priceinfo);
 }   

async getProdCompleteDetails()
{
     await this.getProdMetaData();
    await this.getProdPrice();
   
    return this.map;

}

async islogovisible():Promise<boolean>
{
    return await this.logo.isVisible();
}


}


