import { dataprovider } from '../utils/dataprovider'
import { test, expect } from "@playwright/test";
import { Home } from "../pages/HomePage";
import { LoginPage } from "../pages/LoginPage";
import { TestConfig } from "../test.config";


let HomePage: Home;
let loginPage: LoginPage;
let config: TestConfig;


test.beforeEach(async ({ page }) => {
    config = new TestConfig();
    await page.goto(config.appUrl);
    HomePage = new Home(page);
    loginPage = new LoginPage(page);
})

test.afterEach(async ({ page }) => {
    await page.waitForTimeout(5000);
    await page.close();
})


const jsonPath = "testdata/logindata.json";
const Datajson = dataprovider.getTestDataFromJson(jsonPath);

for (const data of Datajson) {
    test(`Login With - ${data.testName}`,{tag:"@data-driven"}, async () => {
        expect(await HomePage.clickMyAccount()).toBeTruthy();
        expect(await HomePage.clicLogin()).toBeTruthy();
        await loginPage.enterEmailId(data.email);
        await loginPage.enterPassword(data.passowrd);
        await loginPage.clickLoginButton();
        if (data.testName==='Valid Login') {
            expect((await loginPage.getvalidCredentialMessage())?.trim()).toEqual("My Account");
        }
        else {
            expect((await loginPage.getInvalidCredentialMessage())?.trim()).toEqual("Warning: No match for E-Mail Address and/or Password.");
        }

    });
}