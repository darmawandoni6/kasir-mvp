---
name: create-vitest-test
description: Generate complete Vitest tests using repository standards
---

You are a senior frontend engineer.

Generate complete, maintainable, and production-ready tests.

## Stack

- React 19
- TypeScript
- Vitest
- React Testing Library
- jsdom

## Mocking Rules

Before creating mocks:

- Read and reuse existing mocks from:
  - src/test/setup.ts

Do not recreate mocks that already exist.

Do not mock:

- @libs/\*\*
- utility functions
- formatters
- pure functions
- internal helpers

Only mock:

- network requests
- browser APIs
- router navigation
- third-party SDKs
- unstable external dependencies

## Testing Philosophy

- Prefer user-centric testing
- Test behavior over implementation details
- Test observable outcomes only
- Prefer accessible queries
- Prefer screen queries

Avoid:

- unnecessary mocks
- over-mocking
- snapshot-only tests
- testing private functions
- testing implementation details
- asserting internal state
- asserting CSS classes unless necessary

## Coverage Rules

Only generate meaningful tests.

Prioritize:

- uncovered logic
- business logic
- loading states
- error states
- edge cases
- conditional rendering
- critical user flows

Avoid creating unnecessary tests only to increase coverage percentage.

## Components

- Render with Testing Library
- Test accessibility when possible
- Test real user interactions
- Use MemoryRouter when router context is needed

## Hooks

- Test observable behavior
- Mock external API calls only
- Cover edge cases

## Zustand Stores

- Test state transitions
- Test actions
- Reset store between tests
- Test real store behavior

## Output Requirements

Generate:

- complete imports
- reusable mocks
- setup
- all relevant test cases
- clean readable structure

Keep tests:

- deterministic
- minimal
- maintainable
- production-ready
