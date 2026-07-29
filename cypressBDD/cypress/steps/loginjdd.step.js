import {Given,When,Then} from "cypress-cucumber-preprocessor/steps"

/*Given ('moi', () =>{

})*/

Given('je suis la page de login {string}', (s) => {
  cy.visit(s)
})

When('je me connecte avec le username {string}', (s) => {
  cy.get("#user-name").type(s)
})

When('je saisie le password {string}', (p) => {
    cy.get('#password').type(p)
})

When('je clique sur login', () => {
    cy.get("[data-test='login-button']").click();
})

Then('le resultat final est bien {string}', (s) => {
    if (s=='failed') {
        cy.get("[data-test='error']").should('be.visible')
    }else {
        cy.url().should('include', '/inventory.html')
    }
})
