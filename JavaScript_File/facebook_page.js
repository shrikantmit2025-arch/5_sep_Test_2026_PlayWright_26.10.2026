export class facebookpage { 

    construcgtor(page) { 

        this.page = page;
       this.createNewuser=page.getByRole('link', { name: 'Create new account' });
    }

    async fabookNewUserUrl() { 

        await this.page.goto("https://www.facebook.com/reg/?_rdr");
    }

     
    async gotoNewuser(){
        await this.createNewuser.click();
    }
}