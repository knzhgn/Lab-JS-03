// module_examples.js
// Lab 3.2: Module Pattern — Three Variations
// Ch. 3, "Writing a Pattern"; Ch. 7, "The Module Pattern"

'use strict';

// ─── Example 1: Basic Module Pattern (IIFE) ───────────────────────────────
const CounterModule = (() => {
  // Private state — not accessible outside this closure
  let count = 0;
  const MAX = 10;

  // Private function — internal use only
  const isAtMax = () => count >= MAX;

  // Public API — the only interface consumers interact with
  return {
    increment() {
      if (isAtMax()) {
        console.log('Counter is at maximum');
        return;
      }
      count++;
    },
    decrement() {
      if (count > 0) count--;
    },
    getCount() {
      return count;
    },
    reset() {
      count = 0;
    },
  };
})();

CounterModule.increment();
CounterModule.increment();
console.log('Count:', CounterModule.getCount()); // 2
console.log('Direct access:', typeof CounterModule.count); // undefined — private!

// ─── Example 2: Module Pattern with Private Variables ─────────────────────
const UserStore = (() => {
  // Private data store
  const users = new Map();
  let nextId = 1;

  // Private helper
  const generateId = () => `user_${nextId++}`;

  return {
    addUser(name, email) {
      const id = generateId();
      users.set(id, { id, name, email });
      return id;
    },
    getUser(id) {
      return users.get(id) || null;
    },
    getAllUsers() {
      return Array.from(users.values());
    },
    count() {
      return users.size;
    },
  };
})();

const id1 = UserStore.addUser('Aisha', 'aisha@example.com');
const id2 = UserStore.addUser('Bekzat', 'bekzat@example.com');
console.log('Users:', UserStore.count()); // 2
console.log('User:', UserStore.getUser(id1).name); // Aisha

// ─── Example 3: ES6 Module equivalent ────────────────────────────────────
// In a real project, this would be a separate .mjs file with:
//   export const createLogger = (prefix) => { ... }
// Here we simulate the pattern inline:

const createLogger = (prefix) => {
  // Private config
  const timestamp = () => new Date().toISOString();

  // Public interface
  return {
    log: (msg) => console.log(`[${prefix}] ${timestamp()}: ${msg}`),
    warn: (msg) => console.warn(`[${prefix}] WARN ${timestamp()}: ${msg}`),
  };
};

const appLogger = createLogger('APP');
appLogger.log('Module Pattern examples complete');
