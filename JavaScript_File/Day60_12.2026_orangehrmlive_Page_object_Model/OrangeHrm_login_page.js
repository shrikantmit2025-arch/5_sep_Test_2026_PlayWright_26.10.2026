export class OrangHrmLoginPage { 

    constructor(page) { 

        // logain page locator created 
        this.page = page;
        this.userNameInput = page.locator('//input[@name="username"]');  
        this.passwordInput = page.locator('//input[@name="password"]');
        this.loginButton = page.locator('//button[@type="submit"]');
    }
    // page navigation
    async loginUrl() { 

        await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    }
    // fill input 
    async loginMethod(userName, password) { 

       await  this.userNameInput.fill(userName);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
}