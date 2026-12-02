const { expect } = require('@wdio/globals')
const { browser } = require('@wdio/globals')


const LoginPage = require('../pageobjects/login.page')
const SuccessPage = require('../pageobjects/success.page')
const loginData = require('../data/loginData')

describe('Login Application', () => {

    it('Test case 1: Positive LogIn test', async () => {
        //1. Open page
        await LoginPage.open()

        //2.Type username student into Username field
        //3.Type password Password123 into Password field
        //4. Push Submit button
        await LoginPage.login(
            loginData.validUser.username,
            loginData.validUser.password
        )

        //5. Verify new page URL contains practicetestautomation.com/logged-in-successfully/
        const currentUrl = await browser.getUrl();

        expect(currentUrl).toContain(
            'practicetestautomation.com/logged-in-successfully/'
        );

        //6. Verify new page contains expected text ('Congratulations' or 'successfully logged in')
        const successMessage =
            await SuccessPage.getSuccessMessageText()

        expect(successMessage).toContain(
            'Congratulations student. You successfully logged in!'
        )

        //7.Verify button Log out is displayed on the new page
        const logoutVisible =
            await SuccessPage.isLogoutButtonDisplayed();

        expect(logoutVisible).toBe(true);

    })

    it('Test case 2: Negative username test', async () => {

        // 1. Open page
        await LoginPage.open()

        // 2. Type username incorrectUser into Username field
        // 3. Type password Password123 into Password field
        // 4. Push Submit button
        await LoginPage.login(
            loginData.invalidUser.username,
            loginData.invalidUser.password
        )

        // 5. Verify error message is displayed
        // 6. Verify error message text is Your username is invalid! 
        const errorValidation =
            await LoginPage.verifyErrorMessage(
                'Your username is invalid!'
        )

        expect(errorValidation).toBe(true) 
      
    })

    it('Test case 3: Negative password test', async () => {

    // 1. Open page
    await LoginPage.open()

    // 2. Type username student into Username field
    // 3. Type password incorrectPassword into Password field
    // 4. Push Submit button
    await LoginPage.login(
        loginData.invalidPassword.username,
        loginData.invalidPassword.password
    )

    // 5. Verify error message is displayed
    // 6. Verify error message text is Your password is invalid!
    const errorValidation =
            await LoginPage.verifyErrorMessage(
                'Your password is invalid!'
        )

     expect(errorValidation).toBe(true) 

})


})