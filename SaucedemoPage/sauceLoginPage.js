
import { BasePageMethod } from "./BasePage"; //class name import the value 
import { expect } from "@playwright/test"; // assertion


export class SauceLoginPageLocator extends BasePageMethod { 

    constructor(page) {
        super(page);
        this.page = page;

        this.userNameInput = page.locator('#user-name'); // id attribute user as locator value user-name with #
        this.passwordInput = page.locator('#password');
        this.loginButton = page.locator('#login-button');

        // product other page we can write locator one class 
        this.pageTitle = page.locator('.title'); //css class attribute value user dot and attribute vlaue
        this.pagemenuButton = page.locator('#react-burger-menu-btn');
        this.pageinventory  = page.locator('#inventory_sidebar_link');
        this.pagelogoutLink = page.locator('#logout_sidebar_link');
        this.pageAllInventory = page.locator('#inventory_sidebar_link');

        this.pageDynamicCatalog = page.locator('#dynamic_catalog_sidebar_link');
        this.pageCatagaryLazyLoad = page.locator('#dynamic_catalog_lazy_load_link');
        this.pageCatagarySpinnerLoad = page.locator('#dynamic_catalog_spinner_link')
        this.pageCatagaryslider = page.locator('#dynamic_catalog_slider_link')

        this.page = page.locator("#shopping_cart_container");

     }

    //  base class coman method call inside child class method
    async gotourl() {

        await this.sauceNavigate("https://www.saucedemo.com/");
    }

    async gotologin(username, password) {
        // using parent class method we pass value locator and fill value to locator
        
        await this.sauceEnterText(this.userNameInput,username);
        await this.sauceEnterText(this.passwordInput, password);
        await this.sauceClickButton(this.loginButton); 
    }
    
    async loginUser(username, password) {
        // same class method we call locator and fill the value respected veriable 

        await this.userNameInput.fill(username);
        await this.passwordInput.fill(password);   
        await this.loginButton.click();
    }
    async verifyInventoryPage() { 

        await expect(this.pageTitle).toHaveText("Products");
    }
    async sauceLogOut() { 
         // parent method call using this.methodname(pass value this.locatorVariable)
        await this.sauceClickButton(this.pagemenuButton);
        await this.sauceClickButton(this.pagelogoutLink);
    }
    async inventory() { 
        // await this.sauceClickButton(this.pageinventory);
    }
}

































































