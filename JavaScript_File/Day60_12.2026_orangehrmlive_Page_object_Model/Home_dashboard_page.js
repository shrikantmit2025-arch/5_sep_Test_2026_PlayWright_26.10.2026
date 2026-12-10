export class Home_DashboardPage { 

    constructor(page) {
        this.page = page;
        this.dashBord  = page.locator('//span[text()="Dashboard"]');
        this.adminPage = page.locator('//span[text()="Admin"]');
        this.pim       = page.locator('//span[text()="PIM"]');
        this.live      = page.locator('//span[text()="Leave"]');
        this.time      = page.locator('//span[text()="Time"]');
        this.myInfo    = page.locator('//span[text()="My Info"]');
        this.clam      = page.locator('//span[text()="Claim"]');

    }
    
    async gotoAdminPage() { 
       await this.adminPage.click();
    }

    async gotoPIMPage() { 

        await this.pim.click();
    }

    async gotoLivePage() { 

        await this.live.click();
    }

    async gotoTimePage() { 

        await this.time.click();
    }
    async gotoMiInfoPage() { 

        await this.myInfo.click();
    }

    async gotoClamPage() { 
        await this.clam.click();
    }
    async gotoDashBordPage() {
        await  this.dashBord.click();
     }
}