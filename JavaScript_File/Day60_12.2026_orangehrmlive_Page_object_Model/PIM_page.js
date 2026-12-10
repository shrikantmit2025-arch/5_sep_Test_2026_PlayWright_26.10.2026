import { expect } from "@playwright/test";

export class pimPage { 
    constructor(page) { 
        this.page = page;
        this.pimpageHeader = page.locator('//h6[text()="PIM"]');

    }
    async verifyPimHeader() {

        await expect(this.pimpageHeader).toHaveText('PIM');
     }
}