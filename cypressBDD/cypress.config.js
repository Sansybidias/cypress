const { defineConfig } = require("cypress");
const cucumber = require("cypress-cucumber-preprocessor").default; //a ajouter pour le preprocessor

module.exports = defineConfig({
  allowCypressEnv: true,
  // reporter: "mochawesome",
   reporter: "cypress-mochawesome-reporter",
  reporterOptions: {
    reportDir: "cypress/reports",
    charts: true,
    reportPageTitle: "Rapport des tests",
    embeddedScreenshots: true,
    inlineAssets: true,
 },

  e2e: {
    specPattern: "**/*.feature", // a ajouter pour le preprocessor
    setupNodeEvents(on, config) {
      // implement node event listeners here
      on("file:preprocessor", cucumber()); // ajouter pour le preprocessor
      require("cypress-mochawesome-reporter/plugin")(on); // ajouter pour le rapport
      return config;
    },
  },
});
