export class FacebookRegister{
    constructor(page){
        this.page=page;
        this.Firstname =page.locator('//input[@autocomplete="given-name"]');
        this.Surnane =page.locator('//input[@autocomplete="family-name"]');
        this.day=page.locator('//span[text()="Day"]');
        this.month=page.locator('//span[text()="Month"]');
        this.year=page.locator('//span[text()="Year"]');
        this.gender=page.locator('//span[text()="Select your gender"]');
        this.mobile =page.getByRole('textbox', { name: 'Mobile number or email address' });
        this.EnterPassword=page.locator('span').filter({ hasText: 'Password' });
        this.Submitbutton = page.getByRole('div', { name: "Submit" });
    }

   
    async fabookNewUser() { 

        await this.page.goto("https://www.facebook.com/reg/?_rdr");
    }
    async datafill(fist) {
        
         await this.Firstname.fill("shriknat");
    }
   

}