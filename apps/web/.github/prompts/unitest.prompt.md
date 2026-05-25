---
mode: agent
description: Generate Vitest tests using repository standards
tools: ['codebase']
---

Create production-ready Vitest tests for the selected file.

Requirements:

- Follow repository testing standards
- Reuse existing mocks from src/test/setup.ts
- Follow nearby test patterns
- Prioritize uncovered logic and critical flows
- Test behavior over implementation details

Avoid:

- unnecessary mocks
- snapshot-only tests
- testing private implementation
