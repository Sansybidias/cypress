
import {Given,When,Then} from "cypress-cucumber-preprocessor/steps"


// Given('Sandy', () => {
//   // Write code here that turns the phrase above into concrete actions
//})
Given('F: je suis sur la page de login {string}', (s) => {
    cy.visit(s);
})

When('F: Je me connecte avec les id {string}', (s) => {
    cy.fixture("jdd.json").then((users) =>{
        const data = users[s];
        cy.get('#user-name').type(data.username);
        cy.get('#password').type(data.password);

    });
});

When('F: je clique sur le bouton Login', () => {
    cy.get("#login-button").click();
})


Then('F: le statut de la requete est {string}', (s) => {
    s==='success'
        ? cy.url().should('include', '/inventory.html')
        : cy.get("[data-test='error']").should("be.visible")
})




