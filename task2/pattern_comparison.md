# Pattern Comparison: Module Pattern Variants

| Pattern | Mechanism | Private State | Public API | When to Use |
|---------|-----------|--------------|------------|-------------|
| Module Pattern (IIFE) | Closure + IIFE | Yes (closure vars) | Returned object | Legacy environments, no build tool |
| Revealing Module | Closure + explicit map | Yes | Mapped object literal | When explicit API mapping is desired |
| ES6 Modules (Ch. 5) | File-level scope | Yes (non-exported) | `export` statements | Modern projects with bundlers |
| Namespace Pattern (Ch. 11) | Nested objects | No | Object properties | Organizing multiple modules |

## Evolution
The IIFE-based Module Pattern → Revealing Module → CommonJS (Node.js) → ES6 native modules. Each iteration improved on the previous: ES6 modules add static analysis, tree-shaking, and circular dependency support impossible with closures.

Ch. 3, "Writing a Pattern": "Remember that originality is not key in pattern design." The Module Pattern evolved through community iteration, not invention from scratch.
