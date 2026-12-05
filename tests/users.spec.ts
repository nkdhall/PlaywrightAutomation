import {test,expect} from '@playwright/test';
import { request } from 'node:http';

let AUTH_TOKEN={'Authorization': 'Bearer gorest_bQNReLhKYk5Q2hjaHSf4rYjjHjNgHrL90N5BsXJcbp81FzN1j'};

test("Fetch all users", async({request})=>
{
    let response = await request.get("https://gorest.co.in/public/v3/users/01a240cb-3af1-7c67-9e80-179847ec0660",{headers:AUTH_TOKEN});
    console.log(response); //this is response object which needs to be 

    let responsebody = await response.json();

    console.log(responsebody);

    console.log ("Status code is " +response.status());
    console.log ("Status text is: " + response.statusText());

});

//01a240cb-3af1-7c67-9e80-179847ec0660
test("Create a new user", async({request})=>
{
    let userdata ={
        "name": "Yashi Test",
        "email": "yashitest123@gmail.com",
        "status": "active"
    }

    let response = await request.post("https://gorest.co.in/public/v3/users",{headers:AUTH_TOKEN, data:userdata});
    console.log(response); //this is response object which needs to be 

    let responsebody = await response.json();

    console.log(responsebody);

    console.log ("Status code is " +response.status());
    console.log ("Status text is: " + response.statusText());

});

test("Delete Data" , async({request}) => 
{
    let response =await request.delete("https://gorest.co.in/public/v3/users/01a240cb-3af1-7c67-9e80-179847ec0660",{headers:AUTH_TOKEN});

    
    let responsebody = await response.json();

    console.log(responsebody);

    console.log ("Status code is " +response.status());
    console.log ("Status text is: " + response.statusText());
});