_\*\*question_
1-Answer
var--Scope: Function-scoped

Re-declaration: Allowed in the same scope.

Re-assignment: Allowed.

Hoisting: Gets hoisted to the top of its scope, initialized with undefined.

const--Scope: Block-scoped (like let).

Re-declaration- Not allowed in the same scope.

Re-assignment-- Not allowed — must be initialized at declaration.

Hoisting-- Hoisted but not initialized (same Temporal Dead Zone as let).

let--Scope: Block-scoped

Re-declaration-- Not allowed in the same scope.

Re-assignment--Allowed.

Hoisting: Hoisted but not initialized → using before declaration throws an error

\*\* Quesion
What is the difference between map(), forEach(), and filter()?
2-Answer
forEach()

Purpose- Run a function once for each element in an array.

Return--Nothing (undefined).

Use case--When you just want to perform side effects (e.g., logging, updating DOM, pushing into another array).

map()

Purpose- Transform each element and create a new array.

Return--A new array with the same length as the original.

Use case-- When you want to apply a transformation to every item.
filter()

Purpose-- Keep only elements that pass a condition (test).

Return-- A new array with fewer (or equal) elements.

Use case-- When you want a subset of the array.

** Question
What are arrow functions in ES6? 3. Answer
Arrow functions are a shorter syntax for writing functions, introduced in ES6 [ECMAScript 2015]. \*** Question
How does destrring uctuassignment work in ES6?
4 Answer
ES6 distributing
1--Object Destructuring
2--Array Destructuring
3-- Nested Destructuring
4-- Function Parameters with Destructuring

\*\*Question
Explain template literals in ES6. How are they different from string concatenation?
5- Answer
Template Literals--
Template literals (introduced in ES6) are strings wrapped in backticks (`) instead of quotes (' or ").

They let you:

1--Embed variables directly (string interpolation).

2--Write multi-line strings easily.

3--Include expressions inside strings

-- Difference from String Concatenation
**Traditional Concatenation**
Verbose (+ everywhere)

Harder to read for multi-line strings

Easy to make mistakes

**Template Literals**
Cleaner, readable, maintainable

Supports multi-line strings easily

Can embed expressions directly
