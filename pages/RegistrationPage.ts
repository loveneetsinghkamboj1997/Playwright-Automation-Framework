import { Page, Locator } from "@playwright/test";

export class Registration {

    private readonly page: Page;
    private readonly FirstName: Locator;
    private readonly LastName: Locator;
    private readonly EmailId: Locator;
    private readonly Telephone: Locator;
    private readonly Password: Locator;
    private readonly ConfirmPassword: Locator;
    private readonly CheckboxPrivatePolicy: Locator;
    private readonly buttonContinue: Locator;
    private readonly confirmationMessage:Locator;
    private readonly buttonContinueonAccountCreated: Locator;



    constructor(page: Page) {
        this.page = page;
        this.FirstName = this.page.getByRole("textbox", { name: "* First Name" });
        this.LastName = this.page.getByRole("textbox", { name: "* Last Name" });
        this.EmailId = this.page.getByRole("textbox", { name: "* E-Mail" });
        this.Telephone = this.page.getByRole("textbox", { name: "* Telephone" });
        this.Password = this.page.locator("#input-password");
        this.ConfirmPassword = this.page.locator("#input-confirm");
        this.CheckboxPrivatePolicy = this.page.locator("input[name='agree']");
        this.buttonContinue = this.page.getByRole("button", { name: "Continue" });
        this.confirmationMessage = this.page.locator("#content h1");
        this.buttonContinueonAccountCreated = this.page.getByRole("link", { name: "Continue" });
    }

    async enterFirstName(firstName: string) {
        await this.FirstName.fill(firstName);
    }

    async enterLastName(lastName: string) {
        await this.LastName.fill(lastName);
    }

    async enterEmailID(emailId: string) {
        await this.EmailId.fill(emailId);
    }

    async enterTelephone(telephone: string) {
        await this.Telephone.fill(telephone);
    }

    async enterPassword(password: string) {
        await this.Password.fill(password);
    }

    async enterConfirmPassword(confirmPassword: string) {
        await this.ConfirmPassword.fill(confirmPassword);
    }

    async clickContinue() {
        await this.buttonContinue.click();
    }

    async getConfirmationMessage() {
        return (await this.confirmationMessage.textContent())?.trim();
    }

    async clickCheckboxPrivatePolicy() {
        await this.CheckboxPrivatePolicy.click();
    }

    async clickContinueOnAccountCreated() {
        await this.buttonContinueonAccountCreated.click();
    }




}