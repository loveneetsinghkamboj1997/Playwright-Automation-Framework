# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: AccountRegistration.spec.ts >> Account Login With Valid Credentials
- Location: tests\AccountRegistration.spec.ts:57:5

# Error details

```
Error: locator.fill: value: expected string, got undefined
```

```
Error: locator.textContent: Target page, context or browser has been closed
Call log:
  - waiting for locator('#content h2:has-text(\'My Account\')')

```

# Test source

```ts
  1  | import { Page, Locator } from "@playwright/test";
  2  | 
  3  | 
  4  | export class LoginPage{
  5  | 
  6  |     private readonly page: Page;
  7  |     private readonly textboxEmailID: Locator;
  8  |     private readonly textboxPasswprd: Locator;
  9  |     private readonly buttonLogin: Locator;
  10 |     private readonly invalidCredentialMessage: Locator;
  11 |     private readonly validCredentialMessage: Locator;
  12 | 
  13 | 
  14 |     constructor(page :Page)
  15 |     {
  16 |         this.page=page;
  17 |         this.textboxEmailID=page.getByRole("textbox",{name:"E-Mail Address"});
  18 |         this.textboxPasswprd=page.getByRole("textbox",{name:"Password"});
  19 |         this.buttonLogin=page.getByRole("button",{name:"Login"});
  20 |         this.invalidCredentialMessage=page.locator("#account-login div i");
  21 |          this.validCredentialMessage=page.locator("#content h2:has-text('My Account')");
  22 |     }
  23 | 
  24 | 
  25 |     async enterEmailId(emailId: string) {
  26 |         await this.textboxEmailID.fill(emailId);
  27 |     }
  28 | 
  29 |     async enterPassword(password: string) {
  30 |         await this.textboxPasswprd.fill(password);
  31 |     }
  32 | 
  33 |     async clickLoginButton() {
  34 |         await this.buttonLogin.click();
  35 |     }
  36 | 
  37 |     async getInvalidCredentialMessage() {
  38 |        return await this.invalidCredentialMessage.innerText();
  39 |     }
  40 | 
  41 |     async getvalidCredentialMessage() {
> 42 |        return await this.validCredentialMessage.textContent();
     |                                                 ^ Error: locator.textContent: Target page, context or browser has been closed
  43 |     }
  44 | 
  45 | 
  46 |     //#content h2:has-text("My Account")
  47 | 
  48 | }
```