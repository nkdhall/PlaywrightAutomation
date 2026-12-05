import {test, expect} from '../src/fixtures/pagefixtures.js'


test.beforeEach(async ({lp}) =>
{
    await lp.goToLoginPage();
    await lp.doLogin(process.env.USER_NAME!,process.env.PASSWORD!);
})

test("Search Header" , async({sp,hp}) =>
{

    await hp.dosearch("macbook");
    let searchresult = await sp.getSearchResultsPageHeader();

    expect(searchresult).toContain("macbook");


});


test ("Verify search functionality result count" , async ({sp,hp}) =>
{
    await hp.dosearch("macbook");
    let resultcount= await sp.getSearchResultsCount();
    expect(resultcount).toBeGreaterThan(0);

});

test ("Verify clicking on product lands to product info page" , async ({sp,hp,page}) =>
{

    await hp.dosearch("macbook");
    await sp.clickProduct("MacBook");

    expect(page).toHaveTitle("Search - macbook");
    


});