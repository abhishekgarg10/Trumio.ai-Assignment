const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({

testDir: './tests',

workers: 1,   
use: {
headless: false,
screenshot: 'only-on-failure',
video: 'retain-on-failure'
},

reporter: [
['html', { open: 'never' }]
]

});