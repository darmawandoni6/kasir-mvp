# Repository Standards

## Stack

- React 19
- TypeScript
- Vite
- Vitest
- React Testing Library
- jsdom
- Zustand
- React Router DOM v7
- React Hook Form
- TailwindCSS v4

## General Conventions

- Follow existing repository patterns
- Reuse existing utilities and helpers
- Keep code readable and maintainable
- Prefer composition over abstraction
- Avoid unnecessary complexity

## Architecture

Main folders:

- pages
- components
- hooks
- stores
- services
- utils

## Testing Standards

- Use Vitest only
- Never use Jest
- Never use Enzyme

- Use describe / it / expect
- Use vi.fn for mocks

## Mocking Rules

Before creating mocks:

- Read and reuse existing mocks from:
  - src/test/setup.ts

Do not recreate reusable mocks.

Do not mock internal libraries:

- @libs/\*\*

Prefer real implementations for:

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
- Prefer screen queries
- Prefer accessible queries

Avoid:

- unnecessary mocks
- over-mocking
- snapshot-only tests
- testing private functions
- testing implementation details
- asserting internal state
- asserting CSS classes unless required

## Coverage Philosophy

Prioritize testing:

- uncovered logic
- critical user flows
- loading states
- error states
- conditional rendering
- business logic
- edge cases

Avoid writing meaningless tests only to increase coverage percentage.

Prefer maintainability and readability over excessive coverage.
