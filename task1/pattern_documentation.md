# Email Validator Pattern — Formal Pattern Documentation

## Pattern Name
**Email Validator Pattern**

## Description
A validation utility that tests a string value against the expected email format, returning a result object indicating validity and an error message when applicable.

## Context Outline
This pattern applies when:
- User input must be validated before server-side processing
- The application uses forms that collect email addresses
- Immediate feedback (inline validation) is needed in the UI

## Problem Statement
User-submitted email strings may be malformed (missing `@`, invalid domain). Without validation, these values reach the server, causing failed database writes or undeliverable emails. The application needs a reusable, side-effect-free validation function.

## Solution
A pure function that:
1. Accepts a string input
2. Checks for null/empty — returns `{valid: false, error: 'Email is required'}`
3. Tests against email regex
4. Returns `{valid: true}` on success or `{valid: false, error: '...'}` on failure

## Design
The function is a **pure function** — it has no side effects and always returns the same output for the same input. It does not modify external state or make network calls.

## Implementation
```javascript
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateEmail(email) {
  if (!email || email.trim() === '') {
    return { valid: false, error: 'Email is required' };
  }
  if (!emailRegex.test(email)) {
    return { valid: false, error: 'Invalid email format' };
  }
  return { valid: true };
}
```

## Examples
See `pattern_example.js`

## Consequences
**Benefits:** Reusable across any form; pure function is easy to test; clear error messages improve UX.  
**Trade-offs:** Regex validation cannot confirm whether the email address actually exists (requires server-side verification).

## References
Ch. 3, "The Structure of a Design Pattern" — structure followed; Ch. 3, "Well-Written Patterns" — criteria applied
