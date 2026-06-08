# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: AccountRegistration.spec.ts >> Account Registration
- Location: tests\AccountRegistration.spec.ts:12:5

# Error details

```
Error: locator.fill: Error: strict mode violation: getByRole('textbox', { name: '* Password' }) resolved to 2 elements:
    1) <input value="" type="password" name="password" id="input-password" class="form-control" placeholder="Password"/> aka getByRole('textbox', { name: '* Password', exact: true })
    2) <input value="" name="confirm" type="password" id="input-confirm" class="form-control" placeholder="Password Confirm"/> aka getByRole('textbox', { name: '* Password Confirm' })

Call log:
  - waiting for getByRole('textbox', { name: '* Password' })

```

# Test source

```ts
  1  | import { Page, Locator } from "@playwright/test";
  2  | 
  3  | export class Registration {
  4  | 
  5  |     private readonly page: Page;
  6  |     private readonly FirstName: Locator;
  7  |     private readonly LastName: Locator;
  8  |     private readonly EmailId: Locator;
  9  |     private readonly Telephone: Locator;
  10 |     private readonly Password: Locator;
  11 |     private readonly ConfirmPassword: Locator;
  12 |     private readonly CheckboxPrivatePolicy: Locator;
  13 |     private readonly buttonContinue: Locator;
  14 | 
  15 | 
  16 | 
  17 |     constructor(page: Page) {
  18 |         this.page = page;
  19 |         this.FirstName = this.page.getByRole("textbox", { name: "* First Name" });
  20 |         this.LastName = this.page.getByRole("textbox", { name: "* Last Name" });
  21 |         this.EmailId = this.page.getByRole("textbox", { name: "* E-Mail" });
  22 |         this.Telephone = this.page.getByRole("textbox", { name: "*Telephone" });
  23 |         this.Password = this.page.getByRole("textbox", { name: "* Password" });
  24 |         this.ConfirmPassword = this.page.getByRole("textbox", { name: "* Password Confirm" });
  25 |         this.CheckboxPrivatePolicy = this.page.locator("input[name='agree']");
  26 |         this.buttonContinue = this.page.getByRole("button", { name: "Continue" });
  27 |     }
  28 | 
  29 |     async enterFirstName(firstName: string) {
  30 |         this.FirstName.fill(firstName);
  31 |     }
  32 | 
  33 |     async enterLastName(lastName: string) {
  34 |         this.LastName.fill(lastName);
  35 |     }
  36 | 
  37 |     async enterEmailID(emailId: string) {
  38 |         this.EmailId.fill(emailId);
  39 |     }
  40 | 
  41 |     async enterTelephone(telephone: string) {
  42 |         this.Telephone.fill(telephone);
  43 |     }
  44 | 
  45 |     async enterPassword(password: string) {
> 46 |         this.Password.fill(password);
     |                       ^ Error: locator.fill: Error: strict mode violation: getByRole('textbox', { name: '* Password' }) resolved to 2 elements:
  47 |     }
  48 | 
  49 |     async enterConfirmPassword(confirmPassword: string) {
  50 |         this.ConfirmPassword.fill(confirmPassword);
  51 |     }
  52 | 
  53 |     async clickCheckboxPrivatePolicy() {
  54 |         this.CheckboxPrivatePolicy.click();
  55 |     }
  56 | 
  57 |     async clickContinueButton() {
  58 |         this.buttonContinue.click();
  59 |     }
  60 | 
  61 | 
  62 | }
```