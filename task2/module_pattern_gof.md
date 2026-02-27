# Module Pattern — Complete GoF-Style Documentation

## Pattern Name
Module Pattern

## Description
Encapsulates related functionality into a single object, exposing only a public API while hiding internal implementation details. Prevents global namespace pollution by creating private scope through closure.

## Context Outline
Effective when:
- Multiple functions and variables need to share private state
- Global namespace pollution must be avoided
- A clean, minimal public API is required
- The application runs in an environment without native modules (legacy browsers)

## Problem Statement
JavaScript's global scope allows any function to access and modify any variable. As applications grow, unrelated modules accidentally share variable names, causing hard-to-debug conflicts. Direct instantiation of constructor functions exposes all properties publicly.

## Solution
1. Wrap related code in an IIFE to create a private closure scope
2. Declare private variables and functions inside the IIFE
3. Return a plain object exposing only the intended public API
4. Assign the returned object to a named variable

## Design
The module has two layers:
- **Private layer** — Variables and functions accessible only within the closure
- **Public API** — The returned object with explicit method references

## Implementation
See `module_examples.js`

## Consequences
**Benefits:** Encapsulation; namespace safety; clean public API; easy to test public interface.  
**Trade-offs:** Private members are not accessible for unit testing; no inheritance without exposing internals; IIFE-based modules don't support circular dependencies cleanly.

## Corequisites
- **Namespace Pattern** (Ch. 11) — Often used together for hierarchical organization
- **Revealing Module Pattern** — A variant for more explicit public API definition

## Relations
- **Revealing Module Pattern** — Same structure; returns explicit mapping instead of object literal
- **Singleton Pattern** (Ch. 7) — Module Pattern variables are naturally singletons

## Known Usage
jQuery 1.x, Backbone.js, many pre-ES6 libraries

## Discussions
The Module Pattern was essential before ES6. Today, native ES6 Modules provide better tooling support (tree-shaking, static analysis). The IIFE pattern is still useful in non-module environments or for immediately-executing initialization code.
