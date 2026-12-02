const { $ } = require('@wdio/globals')
const Page = require('./page')

class SuccessPage extends Page {

    get successTitle() {
        return $('.post-title')
    }

   get logoutButton() {
    return $('//a[text()="Log out"]')
}

    get successMessage() {
        return $('//strong[contains(text(),"Congratulations")]')
    }

   async getSuccessMessageText() {
        await this.successMessage.waitForDisplayed()
        return await this.successMessage.getText()
    }

    async isLogoutButtonDisplayed() {
        await this.logoutButton.waitForDisplayed();
        return await this.logoutButton.isDisplayed();
    }

}

module.exports = new SuccessPage()