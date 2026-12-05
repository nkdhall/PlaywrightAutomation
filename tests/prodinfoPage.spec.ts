import { Prodinfo } from 'src/pages/ProductinfoPage.js';
import {test, expect} from '../src/fixtures/pagefixtures.js'

test.beforeEach(async ({lp}) =>
{
    await lp.goToLoginPage();
    await lp.doLogin(process.env.USER_NAME!,process.env.PASSWORD!);
})


test("Verify prod image count", async({sp,hp,pi}) =>
{

    await hp.dosearch("Macbook");
    await sp.clickProduct("MacBook Air");

    let imgcount=await pi.getProdImgCount();

    expect(imgcount).toBeGreaterThan(0);
});

test("Verify prod complete info details" , async({sp,hp,pi}) =>

    {

    await hp.dosearch("Macbook");
    await sp.clickProduct("MacBook Air");

    let prodinformation = await pi.getProdCompleteDetails();

    console.log(prodinformation);

    expect.soft(prodinformation.get("Brand")).toBe("Apple");
    expect.soft(prodinformation.get("Product Code")).toBe("Product 17");
    expect.soft(prodinformation.get("Reward Points")).toBe("700");


    });

test("Verify logo is present on the prod info page" , async({pi}) =>
{
let logovisiblity = await pi.islogovisible();
expect(logovisiblity).toBe(true);

});