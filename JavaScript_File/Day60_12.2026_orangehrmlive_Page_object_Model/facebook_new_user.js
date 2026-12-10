export class newUser{

    constructor(page){
        this.page=page;
        this.createNewuser=page.getByRole('link', { name: 'Create new account' });


    }
    async gotoFacebookUrl(){
        await this.page.goto("https://www.facebook.com/");
    }

    async gotoNewuserRegister(){
        await this.createNewuser.click();
    }
}