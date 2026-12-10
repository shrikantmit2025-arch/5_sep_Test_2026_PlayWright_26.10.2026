export class FacebookNewRegister {
    constructor(page) {
        this.page = page;
        this.Firstname = page.locator('//input[@autocomplete="given-name"]');
        this.Surname = page.locator('//input[@autocomplete="family-name"]');

        // Custom dropdown locators
        this.day = page.getByRole('combobox', { name: 'Day' });
        this.month = page.getByRole('combobox', { name: 'Month' });
        this.year = page.getByRole('combobox', { name: 'Year' });

        // Gender radio button locator
        //this.selectGender = page.locator('//div//span[text()="Select your gender" or //div//span[text()="Female"]]');
        //this.selectGender = page.locator('//div//span[text()="Select your gender" and //span[text()="Male"]');
        this.selectGender = page.locator('//span[normalize-space()="Select your gender"]/following-sibling::span[normalize-space()="Male"]');
        //this.selectGender = page.locator('//span[text()="Select your gender"]/following-sibling::span[text()="Male"]');
        this.mobile = page.getByRole('textbox', { name: 'Mobile number or email address' });
        this.EnterPassword = page.locator('//input[@type="password"]');
        this.Submitbutton = page.getByRole('button', { name: 'Submit' });
    }

    async newRegister() {
        await this.Firstname.fill("shriknat");
        await this.Surname.fill("Gopnarayan");

        // Click dropdown, then click the option
        await this.day.click();
        await this.page.getByRole('option', { name: '22', exact: true }).click();

        await this.month.click();
        await this.page.getByRole('option', { name: 'Jan' }).click();

        await this.year.click();
        await this.page.getByRole('option', { name: '2004', exact: true }).click();

        //await this.page.scrollIntoViewIfNeeded();

        // Click the Male radio button
        await this.selectGender.click();


        await this.mobile.fill("9519567545");
        await this.EnterPassword.fill("shriG@777524");
       
        await this.Submitbutton.click();
    }
}