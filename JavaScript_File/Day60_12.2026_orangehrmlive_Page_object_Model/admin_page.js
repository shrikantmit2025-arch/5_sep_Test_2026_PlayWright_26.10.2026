import { expect } from "@playwright/test";
export class adminPage { 
    constructor(page) { 
        this.page = page;
        this.adminpageHeader = page.locator('//h6[text()="Admin"]');

    }
    async verifyAdmin() {

        await expect(this.adminpageHeader).toHaveText('Admin');
     }
}