/// <reference types='cypress'/>

class loginPom {
    
    elements = {
        name : () => cy.get("[data-test='username']"),
        pwd  : ()=> cy.get("[data-test='password']"),
        loginB : () => cy.get("[data-test='login-button']"),
        errormsg : () => cy.get("[data-test='error']")
    }

    enterU(username) {
        this.elements.name().type(username);
    }
    enterP(password) {
        this.elements.pwd().type(password);
    }
    clickB() {
        this.elements.loginB().click()
    }

    login(u,p) {
        this.enterU(u);
        this.enterP(p);
        // this.clickB();
    }
    verifymsg(m) {
        return this.elements.errormsg()
    }


}
export default new loginPom ();