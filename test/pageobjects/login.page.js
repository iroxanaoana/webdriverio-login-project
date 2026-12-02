const { $ } = require('@wdio/globals')
const Page = require('./page');

/**
 * sub page containing specific selectors and methods for a specific page
 */
class LoginPage extends Page {
    /**
     * define selectors using getter methods
     */
    get inputUsername () {
        return $('#username');
    }

    get inputPassword () {
        return $('#password');
    }

    get btnSubmit() {
        return $('#submit');
    }

    get errorMessage() {
        return $('#error')
    }


    /**
     * a method to encapsule automation code to interact with the page
     * e.g. to login using username and password
     */
    async login(username, password) {

        await this.inputUsername.waitForDisplayed()

        await this.inputUsername.setValue(username)
        await this.inputPassword.setValue(password)

        await this.btnSubmit.waitForClickable()
        await this.btnSubmit.click()
    }

    /**
     * overwrite specific options to adapt it to page object
     */
    open () {
    return super.open('practice-test-login/');
    }

    async verifyErrorMessage(expectedText) {
        await this.errorMessage.waitForDisplayed()

        const actualText =
            await this.errorMessage.getText()

        return actualText === expectedText
    }
}

module.exports = new LoginPage();
