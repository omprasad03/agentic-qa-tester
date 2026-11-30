# Agent notes

## What the agents got wrong
1. Planner: first two attempts to fill the textbox failed (role target, then CSS selector). It worked only after using the snapshot reference.
2. Planner: only observed adding and editing. Completing, deleting and filtering in the plan came from general knowledge, not exploration.
3. Generator: verified "1 item left" in the live browser, then wrote toHaveText('1') in the test file. Both tests failed. Found by running the tests, since the agent had no test runner in its session. Fixed to the full text.
4. Generator session could not run its own specs.

## Setup problems solved
- (write here which VS Code harness and MCP config finally worked, in one or two lines)

## Next
- Run report script (what was tested, passed, failed)
- Healer-change check: label each healer edit as selector repair or needs human review
- Add scenarios: edit, delete, filter, empty input, Escape while editing