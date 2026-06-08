import { Page, Locator } from "@playwright/test";

export class Home {
    private readonly page: Page;
    private readonly linkMyAccount: Locator;
    private readonly linkRegister: Locator;
    private readonly linkLogin: Locator;
    private readonly searchTextbox: Locator;
    private readonly searchButton: Locator;


    constructor(page: Page) {
        this.page = page;
        this.linkMyAccount = this.page.locator("span:has-text('My Account')");
        this.linkRegister = this.page.getByRole("link", { name: "Register" });
        this.linkLogin = this.page.getByRole("link", { name: "Login" });
        this.searchTextbox = this.page.getByRole("textbox", { name: "Search" });
        this.searchButton = this.page.locator(".input-group-btn button");
    }

    async isHomePageExists() {
        let title: String = await this.page.title();
        return title ? true : false;
    }

    async clickMyAccount() {
        try {
            await this.linkMyAccount.click();
            return true;
        } catch {
            return false;
        }
    }

    async clicLogin() {
        try {
            await this.linkLogin.click();
            return true;
        } catch {
            return false;
        }
    }

    async clickRegister() {
        try {
            await this.linkRegister.click();
            return true;
        } catch {
            return false;
        }
    }

    async clickSearch() {
        try {
            await this.searchButton.click();
            return true;
        } catch {
            return false;
        }
    }

    async enterSearchBox(searchText: string) {
        try {
            await this.searchTextbox.fill(searchText);
            return true;
        } catch {
            return false;
        }
    }




}  
