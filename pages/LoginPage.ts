import { Page, Locator } from "@playwright/test";


export class LoginPage{

    private readonly page: Page;
    private readonly textboxEmailID: Locator;
    private readonly textboxPasswprd: Locator;
    private readonly buttonLogin: Locator;
    private readonly invalidCredentialMessage: Locator;
    private readonly validCredentialMessage: Locator;


    constructor(page :Page)
    {
        this.page=page;
        this.textboxEmailID=page.getByPlaceholder('E-Mail Address');
        this.textboxPasswprd=page.getByRole("textbox",{name:"Password"});
        this.buttonLogin=page.getByRole("button",{name:"Login"});
        this.invalidCredentialMessage=page.getByText('Warning: No match for E-Mail Address');
         this.validCredentialMessage=page.locator("#content h2:has-text('My Account')");
    }


    async enterEmailId(emailId: string) {
        await this.textboxEmailID.fill(emailId);
    }

    async enterPassword(password: string) {
        await this.textboxPasswprd.fill(password);
    }

    async clickLoginButton() {
        await this.buttonLogin.click();
    }

    async getInvalidCredentialMessage() {
       return await this.invalidCredentialMessage.textContent();
    }

    async getvalidCredentialMessage() {
       return await this.validCredentialMessage.textContent();
    }


}