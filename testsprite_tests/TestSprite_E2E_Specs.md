# TestSprite E2E Test Specs for GitHub User Finder

## Overview
These TestSprite E2E specs cover the main user flows for the GitHub User Finder app running at `http://localhost:5173`.

## Test Cases

### TC001: Search for an existing GitHub user
- Category: Functional
- Priority: High
- Steps:
  1. Open the app at `http://localhost:5173`
  2. Enter `piyush-eon` in the input field labeled `GitHub username`
  3. Click the `Search` button
  4. Wait for the profile card to render
  5. Verify the username `@piyush-eon` appears
  6. Verify the public repos, followers, and following metrics are displayed
  7. Verify the `Recent Repositories` section appears
- Expected result: The user profile and repository list display correctly for the searched GitHub username.

### TC002: Show error for a nonexistent GitHub user
- Category: Functional
- Priority: High
- Steps:
  1. Open the app at `http://localhost:5173`
  2. Enter `thisuserdoesnotexist12345` in the input field labeled `GitHub username`
  3. Click the `Search` button
  4. Wait for the error message to appear
  5. Verify the error text contains `User "thisuserdoesnotexist12345" not found on GitHub.`
- Expected result: A clear error message is shown when the requested GitHub user cannot be found.

### TC003: Validate empty search input
- Category: Functional
- Priority: Medium
- Steps:
  1. Open the app at `http://localhost:5173`
  2. Ensure the search input is empty
  3. Click the `Search` button
  4. Wait for the validation message to appear
  5. Verify the text `Please enter a GitHub username.` is visible
- Expected result: The app prevents an empty search and displays a validation warning.

### TC004: Clear the search input
- Category: Functional
- Priority: Low
- Steps:
  1. Open the app at `http://localhost:5173`
  2. Type `piyush-eon` into the input field labeled `GitHub username`
  3. Click the `Clear input` button
  4. Verify the search input value is empty
- Expected result: The clear button resets the search input.
