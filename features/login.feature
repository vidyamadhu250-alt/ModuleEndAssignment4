
Feature: User Login

  @Login
  Scenario: Verify successful user login
    Given I open the Demo Web Shop login page
    When I click on the Login link
    And I enter valid login credentials
    And I click the Login button
    Then I should see successful login
