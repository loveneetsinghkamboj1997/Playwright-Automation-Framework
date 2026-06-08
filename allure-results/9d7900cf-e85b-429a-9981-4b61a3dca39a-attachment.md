# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: AccountRegistration.spec.ts >> Account Login With InValid Credentials
- Location: tests\AccountRegistration.spec.ts:64:6

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

Expected: "Warning: No match for E-Mail Address and/or Password"
Received: "Warning: Your account has exceeded allowed number of login attempts. Please try again in 1 hour."
```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test";
  2  | import { Home } from "../pages/HomePage";
  3  | import { Registration } from "../pages/RegistrationPage";
  4  | import { LoginPage } from "../pages/LoginPage";
  5  | import { TestConfig } from "../test.config";
  6  | import { randomdatagenerator } from "../utils/randomdatagenerator"
  7  | 
  8  | 
  9  | let HomePage: Home;
  10 | let registrationPage: Registration;
  11 | let loginPage:LoginPage;
  12 | let config:TestConfig;
  13 | 
  14 | 
  15 | // test.beforeAll(async ({ page }) => {
  16 | 
  17 | // })
  18 | 
  19 | 
  20 | test.beforeEach(async ({ page }) => {
  21 |     config = new TestConfig();
  22 |     await page.goto(config.appUrl);
  23 |     HomePage = new Home(page);
  24 |     loginPage=new LoginPage(page);
  25 |     registrationPage = new Registration(page);
  26 | })
  27 | 
  28 | test.afterEach(async ({ page }) => {
  29 |     await page.waitForTimeout(5000);
  30 |     await page.close();
  31 | })
  32 | 
  33 | 
  34 | // test.afterAll(async ({ }) => {
  35 | 
  36 | // })
  37 | 
  38 | 
  39 | test("Account Registration", { tag: "@smoke" }, async () => {
  40 |     expect(await HomePage.clickMyAccount()).toBeTruthy();
  41 |     expect(await HomePage.clickRegister()).toBeTruthy();
  42 |     await registrationPage.enterFirstName(randomdatagenerator.firstName());
  43 |     await registrationPage.enterLastName(randomdatagenerator.lastName());
  44 |     await registrationPage.enterEmailID(randomdatagenerator.emailID());
  45 |     let password = randomdatagenerator.password();
  46 |     await registrationPage.enterPassword(password);
  47 |     await registrationPage.enterConfirmPassword(password);
  48 |     await registrationPage.enterTelephone(randomdatagenerator.telephone());
  49 |     await registrationPage.clickCheckboxPrivatePolicy();
  50 |     await registrationPage.clickContinue();
  51 |     expect(await registrationPage.getConfirmationMessage()).toEqual("Your Account Has Been Created!");
  52 |     await registrationPage.clickContinueOnAccountCreated();
  53 | })
  54 | 
  55 | test("Account Login With Valid Credentials", { tag: "@smoke" }, async () => {
  56 |     expect(await HomePage.clickMyAccount()).toBeTruthy();
  57 |     expect(await HomePage.clicLogin()).toBeTruthy();
  58 |     await loginPage.enterEmailId(config.email);
  59 |     await loginPage.enterPassword(config.password);
  60 |     await loginPage.clickLoginButton();
  61 |     expect((await loginPage.getvalidCredentialMessage())?.trim()).toEqual("My Account");
  62 | })
  63 | 
  64 | test.only("Account Login With InValid Credentials", { tag: "@smoke" }, async ({page}) => {
  65 |     expect(await HomePage.clickMyAccount()).toBeTruthy();
  66 |     expect(await HomePage.clicLogin()).toBeTruthy();
  67 |     await loginPage.enterEmailId(config.Invalid_email);
  68 |     await loginPage.enterPassword(config.Invalid_password);
  69 |     await loginPage.clickLoginButton();
> 70 |     expect((await loginPage.getInvalidCredentialMessage())?.trim()).toEqual("Warning: No match for E-Mail Address and/or Password");
     |                                                                     ^ Error: expect(received).toEqual(expected) // deep equality
  71 | })
```