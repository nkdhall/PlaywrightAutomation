import {test, expect} from '../src/fixtures/pagefixtures.js'
import {CsvHelper} from '../src/utils/csvutils.js'
import {ExcelHelper} from '../src/utils/excelutils.js'

//hooks
test.beforeEach(async({lp}) =>
{
     await lp.goToLoginPage();
});

test("Login Page Test", async({lp}) =>   
{
let title:string  = await lp.getLoginPageTitle();
expect(title).toBe("Account Login");
});

test("Forgot Password Link" , async({lp})=>
{
    let isForgotPaswdLinkAvailable = lp.isForgotPaswdLinkAvailable();
    expect(isForgotPaswdLinkAvailable).toBeTruthy();
});

test("Login" , async({lp})=>
{
    await lp.doLogin(process.env.USER_NAME!,process.env.PASSWORD!);
    //assertion

});

// let testd=CsvHelper.readCsv("src/testdata/LoginData.csv");

// for(let data of testd)
// {

//     test(`Negative Test with csv: ${data.username} and ${data.password}`, async({lp})=> 
//     {
//         await lp.doLogin(data.username,data.password);

//         let errormessage = await lp.gotoerrormsg();
//         console.log(errormessage);
//         expect(errormessage).toBe(" Warning: No match for E-Mail Address and/or Password.");

//     });
// }

// let testdxl=ExcelHelper.readExcel("src/testdata/LoginData.csv");

// for(let data of testd)
// {

//     test(`Negative Test with xlsx: ${data.username} and ${data.password}`, async({lp})=> 
//     {
//         await lp.doLogin(data.username,data.password);

//         let errormessage = await lp.gotoerrormsg();
//         console.log(errormessage);
//         expect(errormessage).toBe(" Warning: No match for E-Mail Address and/or Password.");

//     });

