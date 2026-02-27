// pattern_example.js
// Lab 3.1: Email Validator Pattern — Working Code Example
// Ch. 3, "The Structure of a Design Pattern"

'use strict';

// Configuration — pattern constant, not magic number
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * validateEmail — Email Validator Pattern
 * Pure function: no side effects, deterministic output
 *
 * @param {string} email - The email string to validate
 * @returns {{ valid: boolean, error?: string }}
 */
function validateEmail(email) {
  // Guard: empty or null input
  if (!email || typeof email !== 'string' || email.trim() === '') {
    return { valid: false, error: 'Email is required' };
  }

  // Guard: max length (prevents ReDoS attacks on long strings)
  if (email.length > 254) {
    return { valid: false, error: 'Email address is too long' };
  }

  // Core validation: test against standard email regex
  if (!EMAIL_REGEX.test(email.trim())) {
    return { valid: false, error: 'Invalid email format (expected: user@domain.com)' };
  }

  return { valid: true };
}

// ─── Demo ────────────────────────────────────────────────────────────────────
const testCases = [
  'user@example.com',       // valid
  'invalid-email',           // missing @
  '',                        // empty
  'missing@domain',          // missing TLD
  'good.email+tag@co.uk',   // valid with plus tag
];

testCases.forEach(email => {
  const result = validateEmail(email);
  const status = result.valid ? 'VALID' : `INVALID — ${result.error}`;
  console.log(`"${email}" → ${status}`);
});
