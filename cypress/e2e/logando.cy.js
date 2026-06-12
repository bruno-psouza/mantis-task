describe('Mantis Test Automation', () => {
  const baseUrl = 'https://mantis-prova.base2.com.br';
  const username = Cypress.env('CYPRESS_USERNAME');  // Credenciais de login
  const password = Cypress.env('CYPRESS_PASSWORD');  // Senha de login

  before(() => {
    // Visita a página inicial do Mantis antes de começar os testes
    cy.visit(`${baseUrl}/login_page.php`);
  });

});
