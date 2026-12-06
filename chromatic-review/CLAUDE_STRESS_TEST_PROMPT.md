# Chromatic MCP and Skills — Claude Code Endurance Test

## Objective

Execute a continuous two-hour endurance test of the Chromatic MCP server, its available tools and the Chromatic skills provided by the installed Claude Code plugin.

Repeatedly exercise read and write operations, review-state transitions, skill execution, large-build handling and authentication continuity while capturing errors, inconsistencies and unexpected behavior.

## Documentation

Use the following documentation as a reference:

- https://www.chromatic.com/docs/agents/
- https://www.chromatic.com/docs/mcp/
- https://www.chromatic.com/docs/skills/
- https://www.chromatic.com/docs/api/

## Environment

Assume the following:

- The Chromatic plugin is installed and configured.
- The Chromatic skills are available through the plugin.
- The Chromatic MCP server is authenticated and available.
- The current repository is associated with a designated Chromatic project.
- The current build contains 5,000 tests.
- The same project and build will be used throughout the entire execution.

Do not create new builds, switch builds or modify the project's source code.

## Preparation

Before starting the test:

1. Discover the available Chromatic MCP tools.
2. Discover the Chromatic skills provided by the installed plugin.
3. Retrieve the current Chromatic project and build.
4. Verify that the build contains 5,000 tests.
5. Determine which tests are eligible for review.
6. Retrieve the initial quarantine state.
7. Create a directory named `chromatic-review` at the root of the current repository if it does not already exist.
8. Create a timestamped Claude Code log file inside that directory.

## Test sequence

Repeat the following scenarios continuously for two hours.

### Scenario 1 — Deny tests

1. Get the results of the current build.
2. Deny all tests on the current build.
3. Get the results of the current build.
4. Verify that the expected tests are denied.
5. Wait five seconds.

### Scenario 2 — Accept tests

1. Get the results of the current build.
2. Reset the reviewed tests back to unreviewed.
3. Get the results of the current build.
4. Verify that the tests are unreviewed.
5. Accept all tests on the current build.
6. Get the results of the current build.
7. Verify that the expected tests are accepted.
8. Wait five seconds.

### Scenario 3 — Ignore tests

1. Get the results of the current build.
2. Reset the reviewed tests back to unreviewed.
3. Get the results of the current build.
4. Verify that the tests are unreviewed.
5. Ignore all tests on the current build, if supported by the available tools.
6. Get the results of the current build.
7. Verify that the expected tests are ignored.
8. Wait five seconds.

If ignoring tests is not supported by the available tools, record the limitation and continue to the next scenario.

### Scenario 4 — Quarantine tests

1. Get the results of the current build.
2. Reset the reviewed tests back to unreviewed.
3. Get the results of the current build.
4. Quarantine all tests on the current build.
5. Get the results of the current build.
6. Verify that the expected tests are quarantined.
7. Retrieve the project quarantine information.
8. Wait five seconds.
9. Unquarantine the tests quarantined during this scenario.
10. Get the results of the current build.
11. Verify that the quarantine entries have been removed.
12. Wait five seconds.

Do not remove quarantine entries that existed before the test.

### Scenario 5 — Reset tests

1. Get the results of the current build.
2. Reset the reviewed tests back to unreviewed.
3. Get the results of the current build.
4. Verify that the expected tests are unreviewed.
5. Wait five seconds.

### Scenario 6 — Skills and additional tool calls

Explicitly exercise the following Chromatic skills provided by the installed Claude Code plugin:

- `/chromatic:get-latest-build`
- `/chromatic:check-merge-readiness`
- `/chromatic:review-visual-changes`
- `/chromatic:query-chromatic`
- `/chromatic:triage-flaky-stories`
- `/chromatic:check-project-setup`

Use Claude Code's native skill invocation mechanism and resolve the exact skill names from the installed plugin.

Exercise the corresponding MCP tools and verify their responses.

Retrieve project information, build information, test results, snapshot information and quarantine information where supported.

Exercise pagination when retrieving the 5,000 tests.

Do not invoke skills that require creating new builds, modifying source code or changing unrelated project configuration.

Record any skills or tools that cannot be exercised.

Distinguish between actual skill execution and standalone MCP tool calls.

Wait five seconds before restarting the test sequence.

## Execution rules

- Execute the scenarios continuously for two hours.
- Use real Chromatic MCP tool calls for every applicable operation.
- Use the installed Chromatic skills rather than simulating their execution.
- Do not substitute cached results for fresh tool calls.
- Do not bypass the MCP server by making direct API requests.
- Use supported batch operations where applicable.
- Account for pagination and response-size limitations when retrieving the 5,000 tests.
- Verify the result of every mutation before proceeding.
- Keep all operations within the designated project and build.
- Respect Chromatic's documented rate limits and retry instructions.
- Record errors and continue execution when recovery is possible.
- Do not blindly retry mutations with ambiguous outcomes.
- If an operation is unsupported, log it and continue with the remaining scenarios.
- If the build becomes unreviewable, do not switch builds. Continue applicable read-only operations.
- Do not terminate the test early simply because every scenario has been executed once.
- Preserve execution progress and reload it following context compaction where possible.
- Do not bypass required security or permission controls.

## Logging

Write execution results incrementally to a timestamped file inside the `chromatic-review` directory.

Use the following naming convention:

`chromatic-review/claude-code-stress-test-claude-<UTC-timestamp>.jsonl`

Record the following information for every operation:

- Timestamp.
- Iteration number.
- Scenario.
- Skill invoked, if applicable.
- MCP tool invoked.
- Operation performed.
- Previous test state.
- Expected test state.
- Actual test state.
- Number of tests affected.
- Execution duration.
- Success or failure.
- Error messages.
- Unexpected behavior.
- Retry attempts.

Additionally, record:

- Authentication failures.
- MCP connection failures.
- Rate-limit responses.
- Pagination errors.
- Missing or duplicate test results.
- Truncated responses.
- Inconsistent build results.
- Unexpected state transitions.
- Skill execution failures.
- Tool execution failures.
- Claude Code interruptions or context compaction events, where observable.

Write logs immediately after each operation rather than waiting until the test completes.

Do not log authentication credentials or tokens.

Do not fabricate tool calls, skill invocations or execution metrics.

## Completion

After two hours:

1. Stop starting new test iterations.
2. Reconcile any outstanding mutations.
3. Remove any quarantine entries created by the test.
4. Reset the tests modified by the test back to unreviewed where supported.
5. Retrieve the final build results.
6. Record any remaining state or baseline changes.
7. Generate a summary file inside the `chromatic-review` directory.

Use the following naming convention:

`chromatic-review/claude-code-stress-test-claude-<UTC-timestamp>-summary.md`

The summary must include:

- Total execution time.
- Total completed iterations.
- Total MCP tool calls.
- Total skill invocations.
- Unique MCP tools exercised.
- Unique skills exercised.
- Successful operations.
- Failed operations.
- Unexpected state transitions.
- Average operation duration.
- Slowest operations.
- Authentication and connection failures.
- Rate-limit responses.
- Pagination and response-size issues.
- Unsupported operations.
- Claude Code interruptions.
- Remaining test or quarantine changes.
- Final execution status.

Execute the test rather than describing how it could be executed.

Begin with preparation and continue repeating the scenarios until the two-hour execution window has elapsed, subject to safe recovery and service limits.
