# Lab 3.1: Utility Function Analysis

## Selected Function: `validateEmail()`

### What problem does it solve?
Validates that a string conforms to a standard email format before submission, preventing invalid data from reaching the server.

### In what contexts is it used?
- User registration forms
- Newsletter subscription inputs
- Profile update forms
- Any form that collects email addresses

### How does it solve the problem?
Uses a regular expression to test the input string against the RFC-compliant email pattern. Returns a boolean result and an optional error message.

### Key components of the solution:
1. Regex pattern that covers standard email formats
2. Null/empty string check (early return)
3. Boolean result with descriptive error messages
4. Pure function — no side effects, same input always produces same output
