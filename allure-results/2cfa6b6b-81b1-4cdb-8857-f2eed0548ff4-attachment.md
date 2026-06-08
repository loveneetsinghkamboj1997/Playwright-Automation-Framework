# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: AccountRegistration.spec.ts >> Account Registration
- Location: tests\AccountRegistration.spec.ts:12:5

# Error details

```
Error: page.goto: net::ERR_ABORTED; maybe frame was detached?
Call log:
  - navigating to "https://naveenautomationlabs.com/opencart/", waiting until "load"

```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test";
  2  | import { Home } from "../pages/Home";
  3  | import { Registration } from "../pages/Registration";
  4  | import { TestConfig } from "../test.config";
  5  | import { randomdatagenerator } from "../utils/randomdatagenerator"
  6  | 
  7  | // test.beforeAll(async({})=>{
  8  | 
  9  | // })
  10 | 
  11 | 
  12 | test("Account Registration", { tag: "@smoke" }, async ({ page }) => {
  13 | 
  14 |     const config = new TestConfig();
> 15 |     await page.goto(config.appUrl); 
     |                ^ Error: page.goto: net::ERR_ABORTED; maybe frame was detached?
  16 |     const HomePage = new Home(page);
  17 |     expect(await HomePage.clickMyAccount()).toBeTruthy();
  18 |     expect(await HomePage.clickRegister()).toBeTruthy();
  19 | 
  20 |     const registrationPage = new Registration(page);
  21 |     await registrationPage.enterFirstName(randomdatagenerator.firstName());
  22 |     await registrationPage.enterLastName(randomdatagenerator.lastName());
  23 |     await registrationPage.enterEmailID(randomdatagenerator.emailID());
  24 |     let password=randomdatagenerator.password();
  25 |     await registrationPage.enterPassword(password);
  26 |     await registrationPage.enterConfirmPassword(password);
  27 |     await registrationPage.enterTelephone(randomdatagenerator.telephone());
  28 |     await registrationPage.clickCheckboxPrivatePolicy();
  29 |     await registrationPage.clickContinue();
  30 |     expect(await registrationPage.getConfirmationMessage()).toEqual("Your Account Has Been Created!");
  31 |     await registrationPage.clickContinue();
  32 |     await page.waitForTimeout(5000);
  33 | 
  34 | 
  35 | 
  36 | 
  37 | })
```