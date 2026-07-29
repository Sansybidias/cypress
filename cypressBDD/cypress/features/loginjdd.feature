Feature: Authentification avec jeu de données 
    Background:
        Given je suis la page de login "https://www.saucedemo.com/"
    @smoke
    Scenario Outline: login with jdd
        When  je me connecte avec le username "<username>"
        And je saisie le password "<password>"
        And je clique sur login
        Then le resultat final est bien "<resultat>"
        # Given moi

Examples: 
|username                   |password           |resultat   |
|standard_user              |secret_sauce       |sucess     |
|performance_glitch_user    |secret_sauce       |sucess     |
|locked_out_user            |secret_sauce       |failed     |
|Mouad                      |secret_sauce       |failed     |
