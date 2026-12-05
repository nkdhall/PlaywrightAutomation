import {test,expect} from '../src/fixtures/pagefixtures.js';

//hooks

test.beforeEach(async ({lp}) => 
{
    await lp.goToLoginPage();
    await lp.doLogin("nkdhall@gmail.com", "test1234");

});


test("Homepage Title" , async({hp})=>
{
    let htitle = await hp.getHomePageTitle();

    expect(htitle).toBe("My Account");

});