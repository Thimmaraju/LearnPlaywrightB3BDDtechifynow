Feature: Verify Login functionality

    Background: Launch App
        Given User Launch the Application

    Scenario: Verify login with Valid Creds
        #When User enter username "Admin" and enter Password "admin123"
        When user enter username and password 
        And  User clicks on login button
        Then User should be navigated to dashboard page

    @raju
    Scenario: Verify Login with Valid username and Invalid Password
        When User enter username "Admin" and enter Password "dfnvjr"
        And  User clicks on login button
        Then User should get login error Message


    Scenario: Verify Login with InValid username and valid Password\
        When User enter username "dfhbvh" and enter Password "admin123"
        And  User clicks on login button
        Then User should get login error Message


    Scenario: Verify Login with InValid username and Invalid Password

        When User enter username "dfhbvh" and enter Password "admingvrye123"
        And  User clicks on login button
        Then User should get login error Message