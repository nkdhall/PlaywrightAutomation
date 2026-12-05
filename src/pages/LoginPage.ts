import { test, Locator, Page} from '@playwright/test'
import { BasePage } from './BasePage.js'

export class LoginPage extends BasePage
{
    private readonly emailid:Locator
    private readonly password:Locator
    private readonly loginbtn:Locator
    private readonly forgotpswdlink:Locator
  
    private readonly errormsg:Locator

    constructor(page:Page)
    {
        super(page); // So that page is taken from the parent class
        this.emailid= page.locator('#input-email')
        this.password =page.locator('#input-password')
        this.loginbtn =page.locator("//button[text()='Login']")
        this.forgotpswdlink =page.locator("(//a[text()='Forgotton Password'])[1]")
        
        this.errormsg = page.locator("//div[@class='alert alert-danger alert-dismissible']")
    }


    //public actions methods

    async goToLoginPage()
    {

        await this.page.goto('en-gb?route=account/login');
    }


    async getLoginPageTitle():Promise<string>
    {
        return await this.page.title();
    }

    async isForgotPaswdLinkAvailable():Promise<boolean>
    {
        return await this.forgotpswdlink.isVisible();    
    }

    async doLogin(username:string, password:string)
    {
        await this.emailid.fill(username);
        await this.password.fill(password);
        await this.loginbtn.click();

        await this.page.waitForTimeout(2000);
    }


    async gotoerrormsg():Promise<string>
    {
        let errmsg=await this.errormsg.innerText();
        return errmsg;
    }

}