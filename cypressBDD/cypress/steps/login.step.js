import {Given,When,Then} from "cypress-cucumber-preprocessor/steps"

/*Given ('moi', () =>{

})*/


Given('je suis sur le site {string}', (s) => {
  cy.visit(s);
})

When('je saisie le username {string}', (s) => {
  
  cy.get('#user-name').type(s);
})

When('je saisie le password {string}', (p) => {
    cy.get('#password').type(p)
})

When('je clique sur le button Login', () => {
    cy.get("[data-test='login-button']").click();
})

Then('je suis redige vers la page {string}', (url) => {
    cy.url().should('include',url)
})

Then('un message erreur doit etre affiche', () => {
    cy.get("[data-test='error']").should('be.visible');
})


