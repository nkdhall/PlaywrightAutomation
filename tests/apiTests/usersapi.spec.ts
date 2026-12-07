//import { APIhelpder } from 'src/api/apihelper.js';
import {test,expect} from '../../src/fixtures/apifixtures.js';


let TOKEN = process.env.API_TOKEN;

let AUTH_TOKEN = {'Authorization': `Bearer ${TOKEN}`};

//To run tests in serial mode. We dont need to make change to config so that other tests are not impacted
test.describe.serial("End to End Api Test", ()=>
{
test("Get all users" , async({apihelper})=> 
{
    
    let response = await apihelper.getRequest("public/v2/users/", AUTH_TOKEN);

    console.log(response.responseBody);

    console.log(response.statuscode);
    

    expect(response.responseBody.length).toBeGreaterThan(0);

});

let userid;

test("Create a new user" , async({apihelper})=> 
{
    let userdata ={
        "name": `Kanika Test${Date.now()}`,
        "email": `testkanika${Date.now()}@gmail.com`,
        "status": "active",
        "gender": "female"
    }
    
    let response = await apihelper.postRequest("public/v2/users/",userdata,AUTH_TOKEN);

    console.log(response.responseBody);

    console.log(response.statuscode);
    
    userid = response.responseBody.id;
    console.log(userid);
    expect(response.responseBody.name).toContain("Kanika Test");
});

});

