import { test, expect } from "@playwright/test";
import { Home } from "../pages/HomePage";
import { Registration } from "../pages/RegistrationPage";
import { LoginPage } from "../pages/LoginPage";
import { TestConfig } from "../test.config";
import { randomdatagenerator } from "../utils/randomdatagenerator"


let HomePage: Home;
let registrationPage: Registration;
let loginPage:LoginPage;
let config:TestConfig;


// test.beforeAll(async ({ page }) => {

// })


test.beforeEach(async ({ page }) => {
    config = new TestConfig();
    await page.goto(config.appUrl);
    HomePage = new Home(page);
    loginPage=new LoginPage(page);
    registrationPage = new Registration(page);
})

test.afterEach(async ({ page }) => {
    await page.waitForTimeout(5000);
    await page.close();
})


// test.afterAll(async ({ }) => {

// })


test("Account Registration", { tag: "@smoke" }, async () => {
    expect(await HomePage.clickMyAccount()).toBeTruthy();
    expect(await HomePage.clickRegister()).toBeTruthy();
    await registrationPage.enterFirstName(randomdatagenerator.firstName());
    await registrationPage.enterLastName(randomdatagenerator.lastName());
    await registrationPage.enterEmailID(randomdatagenerator.emailID());
    let password = randomdatagenerator.password();
    await registrationPage.enterPassword(password);
    await registrationPage.enterConfirmPassword(password);
    await registrationPage.enterTelephone(randomdatagenerator.telephone());
    await registrationPage.clickCheckboxPrivatePolicy();
    await registrationPage.clickContinue();
    expect(await registrationPage.getConfirmationMessage()).toEqual("Your Account Has Been Created!");
    await registrationPage.clickContinueOnAccountCreated();
})

test("Account Login With Valid Credentials", { tag: "@smoke" }, async () => {
    expect(await HomePage.clickMyAccount()).toBeTruthy();
    expect(await HomePage.clicLogin()).toBeTruthy();
    await loginPage.enterEmailId(config.email);
    await loginPage.enterPassword(config.password);
    await loginPage.clickLoginButton();
    expect((await loginPage.getvalidCredentialMessage())?.trim()).toEqual("My Account");
})

test("Account Login With InValid Credentials", { tag: "@smoke" }, async () => {
    expect(await HomePage.clickMyAccount()).toBeTruthy();
    expect(await HomePage.clicLogin()).toBeTruthy();
    await loginPage.enterEmailId(config.Invalid_email);
    await loginPage.enterPassword(config.Invalid_password);
    await loginPage.clickLoginButton();
    expect((await loginPage.getInvalidCredentialMessage())?.trim()).toEqual("Warning: No match for E-Mail Address and/or Password");
})