# Module Pattern Research — Lab 3.2

## Historical Context
The Module Pattern emerged in the early 2000s as JavaScript applications grew beyond simple scripts. Before ES6, JavaScript had no native module system — all code shared the global scope. The Module Pattern used **Immediately Invoked Function Expressions (IIFEs)** to create private scope, simulating the encapsulation found in class-based languages.

Christian Heilmann popularized the **Revealing Module Pattern** variant, which explicitly maps all public methods at the end of the module rather than mixing public/private declarations.

## Relationship to Other Patterns
- **Revealing Module Pattern** — A variant that returns an object literal mapping private functions to public names
- **Namespace Pattern** (Ch. 11) — Uses nested objects for organization; Module Pattern provides the encapsulation
- **Singleton Pattern** (Ch. 7) — Module Pattern naturally produces a singleton when assigned to a variable

## Known Usage
- **jQuery** (pre-1.9) used the Module Pattern for its core internals
- **Backbone.js** organizes models and views using module-like IIFEs
- **Node.js CommonJS modules** (`require`/`exports`) are the server-side equivalent

## Modern Adaptations
ES6 Modules (Ch. 5) supersede the IIFE-based Module Pattern in modern codebases, providing native `import`/`export` syntax with file-level scope isolation.
