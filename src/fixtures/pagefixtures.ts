import {test as basetest} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { HomePage } from '../pages/HomePage.js';
import { searchresults } from '../pages/SearchReultsPage.js'
import { Prodinfo } from '../pages/ProductinfoPage.js'

//Define types of page fixtures

type pagefixtures = {

    lp: LoginPage;
    hp: HomePage;
    sp: searchresults;
    pi: Prodinfo;

}

export let test = basetest.extend<pagefixtures>({

    lp:async ({page} , use) => {
        
        let lp = new LoginPage(page);
        await use(lp);

    },

     hp:async ({page} , use) => {
        
        let hp = new HomePage(page);
        await use(hp);

    },

    sp:async ({page} , use) => {

        let sp = new searchresults(page);
        await use(sp);
    },

    pi:async ({page} , use) => {
        
        let pi = new Prodinfo(page);
        await use(pi);
    },


})

export {expect} from '@playwright/test';