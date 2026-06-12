// cypress.config.js
const { defineConfig } = require('cypress');
const dotenv = require('dotenv');

dotenv.config(); // Carrega variáveis do arquivo .env

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://mantis-prova.base2.com.br',
    setupNodeEvents(on, config) {
      // Repassa as credenciais do .env para o Cypress (Cypress.env)
      config.env.CYPRESS_USERNAME = process.env.CYPRESS_USERNAME;
      config.env.CYPRESS_PASSWORD = process.env.CYPRESS_PASSWORD;
      return config;
    },
  },
  component: {
    devServer: {
      framework: 'vue',
      bundler: 'vite'
    }
  },
});
