import {test as basetest} from '@playwright/test';
import { APIhelpder } from '../api/apihelper.js';


type apifixtures = {

    apihelper: APIhelpder;

}

export let test = basetest.extend<apifixtures>({

    apihelper:async ({request} , use) => {
        {
            let apihelper= new APIhelpder(request ,process.env.API_BASE_URL!);
       
            await use(apihelper);

        }
    
    }

    });

export {expect} from '@playwright/test';