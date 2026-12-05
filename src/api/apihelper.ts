import { APIRequestContext } from "@playwright/test";

export class APIhelpder
{

    private readonly request:APIRequestContext;
    private readonly baseurl:string;

    constructor(request:APIRequestContext,baseurl:string)
    {
        this.request=request;
        this.baseurl=baseurl;
    }


    //public http methods:

    async getRequest(endpoint:string,requestheaders?:Record<string,string>){
        let response = await this.request.get(`${this.baseurl}${endpoint}`,{headers:requestheaders});
        
        return{
            statuscode:response.status(),
            responseBody:await response.json()
        };
    }

    async postRequest(endpoint:string,bodyData:object,requestheaders?:Record<string,string>){
        let response = await this.request.post(`${this.baseurl}${endpoint}`,
            {headers:requestheaders , data:bodyData});
        
      return{
            statuscode:response.status(),
            responseBody:await response.json()
        };
    }

    async updateRequest(endpoint:string,bodyData:object,requestheaders?:Record<string,string>){
        let response = await this.request.put(`${this.baseurl}${endpoint}`,{headers:requestheaders , data:bodyData});
        
       return{
            statuscode:response.status(),
            responseBody:response.statusText()
        };
    }

     async deleteRequest(endpoint:string,requestheaders?:Record<string,string>){
        let response = await this.request.delete(`${this.baseurl}${endpoint}`,
            {headers:requestheaders});
        
       return{
            statuscode:response.status(),
            responseBody:response.statusText()
        };
    }
}