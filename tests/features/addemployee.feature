Feature: Verify Add Employee functionality

    Background: Navigate to Add Employee Page
        Given User Launch the Application
        When User enter username "Admin" and enter Password "admin123"
        And  User clicks on login button
        Then User should be navigated to dashboard page
        When User clicks on PIM menu
        And  User clicks on add employee submenu

    Scenario Outline: Verify Add employee with Mandatory details
        And User enter firstname as "<firstname>" and lastname as "<lastname>"
        And User clicks on save button
        Then Employee should be created successfully
        Examples:
            | firstname | lastname |
            | Raju      | G        |
            | Arun      | kumar    |
            | karthik   | K        |

    Scenario: Verify validation Messages for Mandatory Fields
        And User clicks on save button
        Then User should see validation messages for Mandatory fields