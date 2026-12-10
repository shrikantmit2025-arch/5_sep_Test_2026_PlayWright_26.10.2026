import { text } from "node:stream/consumers";

export class BasePageMethod { 
    constructor(page) {
        this.page = page;
     }

    async sauceNavigate(url) { 
                    //url pass other class method 
        await this.page.goto(url);
    }

    async sauceClickButton(locator) { 
                    //locator pass value  
        await locator.click()
    }

    async sauceEnterText(locator1,text) { 
        //locator valur add or fill as per recived value 
        // यहा two value need 1st locator1 value then 2nd we add or fill that locator text value  inside fill() method     
        await locator1.fill(text);
    }

     async sauceGetText(locator2) { 
                    //locator pass value  
         return locator2.textContent();
    }

}