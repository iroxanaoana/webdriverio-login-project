const { browser } = require('@wdio/globals')

module.exports = class Page {
    open(path = '') {
        return browser.url(`https://practicetestautomation.com/${path}`)
    }
}
