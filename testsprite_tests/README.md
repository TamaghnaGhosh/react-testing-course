# TestSprite Testing Guide

This repository is configured for TestSprite MCP testing.

## What is already set up
- `mcp.json` contains a `testsprite` server entry
- `.env` contains `MCP_SERVER_KEY`
- `testsprite_tests/config.json` defines the app URL and testing type
- `testsprite_tests/test_plan.json` defines the main E2E test cases
- `testsprite_tests/TestSprite_E2E_Specs.md` documents the test scenarios

## How to run TestSprite testing
1. Start the app locally:
   ```bash
   npm run dev
   ```
2. Open the TestSprite MCP server in your IDE and start the `testsprite` server.
3. In your IDE chat, ask:
   ```text
   Help me test this project with TestSprite
   ```
4. If prompted, use `http://localhost:5173` as the application URL.
5. Review the generated tests and run them using the TestSprite tools.

## Notes
- The app is a React frontend running at `http://localhost:5173`.
- The generated test plan covers:
  - valid GitHub username search
  - nonexistent user error handling
  - empty input validation
  - clear input behavior
