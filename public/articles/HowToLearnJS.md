# How to Learn a New Language: JavaScript

Recently, I had a university project where we were told to write about any specific programming language we wanted, and I found it fascinating that many concepts that a specific language uses can be applied across multiple programming. So, for fun, I am going to start a series where I post the fundamentals of a programming language as if I were writing a paper/report on it. So, we're starting with the language I initially wrote the report on and my favourite language; **JavaScript**.

## Conceptual Document Tree

```
Programming Concepts
├── Data Structures
│   ├── Lists
│   │   ├── Operations (Sizing, Joining, Appending, Inserting, Mutating, Indexing)
│   │   ├── Strings
│   │   ├── Arrays
│   │   ├── Tuples (Simulated via Arrays)
│   │   └── Files
│   ├── Dictionaries (Records/Maps)
│   ├── Objects
│   └── Mutability (Mutable vs Immutable operations)
├── Types
│   ├── Primitive (Boolean, Integer, Character, Float, BigInt, Symbol)
│   ├── Composite (Objects, Arrays)
│   └── Conversion (Implicit, Explicit/Casting)
├── Variables
│   ├── Scope (Global, Function, Block)
│   ├── Identifiers
│   └── Assignment
├── Blocks
│   ├── Sub-programs (Functions)
│   │   └── Parameter passing (By value, By reference)
│   ├── Whitespace
│   └── Indentation
├── Statements
│   ├── Expressions
│   └── Operators (Unary, Binary, Ternary, Overloading, Precedence)
├── Control
│   ├── Branching (If, Switch)
│   ├── Iteration (For, While, Do...While, For...in, For...of)
│   └── Generators (Yield)
└── Error Handling
    ├── Runtime Errors
    ├── Syntax Errors
    └── Handling (Try/Catch/Finally, Throw)
```

---

## Abstract

JavaScript is a high-level, interpreted programming language created as a scripting language primarily for the purpose of adding scripting functionality to webpages1. It has since evolved from a scripting language into a fully-fledged programming language used in both client-side and server-side applications. Unlike stricter, statically typed languages, JavaScript is weak, dynamically typed and supports multiple paradigms, including event-driven, functional, and imperative styles3. This guide provides a structural overview of its core concepts mapping standard programming theory to JavaScript's specific implementation.

---

## Types

JavaScript is a dynamically/loosely typed language; this means type checking is performed at runtime, not compile time. Therefore, variables are not bound to a specific data type; you do not define types when declaring variables (e.g., you do not write `int x = 5`) 5. A variable can start as a number and be reassigned to a string later without error.

```js
let data = 100;    // Currently a Number
data = "Hello";    // Now a String (Valid in JS)
```

However, TypeScript (a superset) adds static typing, but it is outside the scope of this guide. JavaScript variables can be represented in two types: Primitive Types and Composite Types.

### Primitive Data Types

Primitive data types are the built-in data types provided by JavaScript. They include:

- **BOOLEAN:** Represents a logical entity and can either be `true` or `false`.

- **NUMBER:** JavaScript does not have separate types for Integers and Floats. It uses a single type called 'Number'.

- **STRINGS:** Represents a sequence of characters that are surrounded by single or double quotes. Unlike most languages, JavaScript does not have a specific 'char' data type; it only has the 'string' data type. A character is simply a string with a length of 1 .

- **UNDEFINED:** This is usually assigned to variables that have been declared but not assigned, or it has been explicitly set to the value `undefined`.

- **NULL:** This data type can hold only one possible value, that is, `null`. It's used when you want to explicitly indicate that a variable should have no value or no object assigned.

- **SYMBOL:** Used to create objects which will always be unique, making them useful for creating property keys that are guaranteed to be unique across different objects.

```js
let isActive = true;       // Boolean
let score = 42;            // Number (Integer-like)
let price = 19.99;         // Number (Float-like)
let letter = "A";          // String (no char type)
let x;                     // Undefined
let y = null;              // Null
let sym = Symbol("Hello"); // Symbol
```

- **BIGINT:** Although standard math uses `Number`, a strictly integer-like type, `BigInt`, exists for integers arbitrarily larger than $2^{53}-1$18.

JavaScript

```js
let bigNum = 112345678901234567892234556778567132344768778n // BigInt
```

### Composite Data Types

Non-primitive data types, also known as reference types, are objects and derived data types20. They can store collections of values or more complex entities. The two key non-primitive data types in JavaScript are:

- **OBJECTS:** In JavaScript, an object is an entity with properties and methods. Everything is an object in JavaScript.

```js
let obj = new Object(); // Create an empty generic object
let square = {};        // Another way to create an empty object
let circle = {a: 20, b: 30}; // Create an object with keys and values
```

- **ARRAYS:** With the help of an array, we can store more than one element under a single name. Despite the name, Arrays in JavaScript do not have a fixed size or a single data type. They work more like an `ArrayList` in Java, dynamically allocating memory as the contents of the list are added to it, but with the added feature of accepting multiple data types.

```js
let a = new Array(); // Create an empty Array
let b = [];          // Another way to create an empty Array
let circle = [1, true, "Hello"] // Can accept multiple data types
```

26

Arrays and Functions are strictly speaking Objects in JavaScript. Therefore, the main composite type in JavaScript is the 'Object'.

### Conversion

Being a weak language, JavaScript types can be converted both implicitly and explicitly.

- **IMPLICIT CONVERSION (COERCION):** JavaScript is famous for "type coercion," where it automatically converts types to make an operation work.

```js
let result = "5" - 2; // Result is 3 (String "5" coerced to Number)
let text = "5" + 2;   // Result is "52" (Number 2 coerced to String)
```

- **EXPLICIT CONVERSION (CASTING):** Furthermore, you can manually convert types using built-in wrapper functions like `String()`, `Number()`, or `Boolean()`.

JavaScript

```js
let count = Number("10"); // Manually converts string to number
let val = String(500);    // Manually converts number to string
```

---

## Variables

JavaScript has three main ways to declare variables: `var`, `let`, and `const`. Each of these variable keywords has unique characteristics that affect what can be done with the function.

### Scope

Scope determines the accessibility of variables. JavaScript has three specific scopes based on how the variable is declared:

- **GLOBAL SCOPE:** These are variables that are accessible anywhere in the program36.

- **FUNCTION SCOPE:** These are variables that are only accessible within a function. They are initialised using the `var` keyword.

- **BLOCK SCOPE:** These are variables that are only accessible within the nearest set of curly braces `{}`. They are initialised using the `let` or `const` keyword.

```js
var globalScope = "I am visible to the whole program";

function checkScope() {
    if (true) {
        var functionScoped = "I am visible in the whole function";
        let blockScoped = "I am only visible in this if-block";
    }
    console.log(globalScope);     // Works
    console.log(functionScoped);  // Works
    console.log(blockScoped);     // Error: blockScoped is not defined
}
```

> **Note:** `var` is an old keyword and is only maintained because of its use in legacy code. It is better advised to use the newer, block-scoped keywords like `let` or `const` to avoid variables having scopes that are too wide .

### Identifiers

Identifiers are names for variables, functions, or labels. They must start with a letter, underscore `_` or dollar sign `$`. However, subsequent characters can be digits (0-9). JavaScript is also case-sensitive, so `myVar` and `myvar` are two different variables. Finally, it is conventional to use `camelCase` for variable and function names 41.

```js
const userName;
const _count;
const $value;
const abc123;
```

### Assignment

The basic assignment operator is `=`, which assigns the value of the right operand to the left operand. Furthermore, JavaScript allows compound assignments, which are when an initial operation is done to the variable before the actual assignment.

```js
let x = 10; // Assigns 10 to x
x += 5;     // Compound assignment (x = x + 5)
x -= 3;     // equivalent to x = x - 3
x *= 2;     // equivalent to x = x * 2
x /= 4;     // equivalent to x = x / 4
x %= 4;     // equivalent to x = x % 4
```

---

## Blocks

In JavaScript, a block is a group of statements enclosed in `{}`. One of the most prominent blocks in the language is the function block.

### Sub-Programs

Sub-Programs are primarily functions in JavaScript. If you want to create a function, this is the syntax to do so:

JavaScript

```js
function add(a, b) {
    return a + b;
}
```

This is called Declaring a Function; it is the standard way to declare a function. A function can also be defined in a variable as an expression using the arrow syntax.

```js
const multiply = (a, b) => a * b;
```

Furthermore, you can pass in parameters using two different methods:

**BY-VALUE:** Primitives (numbers and Boolean values) are passed by value. Changing the parameter inside the function does not affect the original variable .

```js
function test(x) {
    x = 10;
}
let a = 5;
test(a);
console.log(a); // still 5
```

**BY-REFERENCE:** Objects and Arrays are passed by reference. Changing a property of the object inside the function does affect the original.

```js
function modify(obj) {
    obj.value = 10;
}
let data = { value: 3 };
modify(data);
console.log(data.value); // 10
```

### Whitespace and Indentation

JavaScript ignores multiple spaces, indentations and newlines (whitespace) in code execution. It is used purely for formatting and readability.

---

## Statements

Statements are instructions executed by the program.

### Expression

An expression is any valid unit of code that resolves to a value.

- `5 + 5` is an expression (resolves to 10).

- myVariable = 10 is an assignment expression.

### Operators

JavaScript supports Unary, Binary, and Ternary operators:

**UNARY OPERATORS:** These operators only need one operand. Examples of unary operators include `typeof`, `delete` .

JavaScript

```
let total = 5 + 3;
typeof "hello"   // string
```

**BINARY OPERATORS:** These operators require two operands. They can be further subdivided into different types based on their functions:

- Arithmetic Operators

- Comparison Operators

- Logical Operators

- And The Assignment Operator

For the arithmetic operators, JavaScript follows standard mathematical rules (BODMAS/PEMDAS). Multiplication `*` takes precedence over addition `+`; this is known as precedence. Finally, the `+` operator is the only operator natively overloaded to handle both numeric addition and string concatenation.

```
// Arithmetic
let sum = 10 + 5;
let remainder = 10 % 3; // Modulus

// Comparison
// strictly equals (checks value AND type) - RECOMMENDED
if (x === 5) { ... }
// loose equals (checks value WITH coercion)
if (x == "5") { ... }

// Logical
if (x > 0 && y < 10) { ... } // AND
if (x > 0 || y < 10) { ... } // OR

// Assignment
const a = 5;
```

**TERNARY OPERATORS:** These operators require three operands. In JavaScript, there is one operator that falls under this category – the conditional operator `? ... :` .

JavaScript

```
const score = 80;
const scoreRating = score > 50 ? "Good" : "Poor";
// "Good"
```

---

## Data Structures

JavaScript includes several built-in data structures65.

### Arrays

JavaScript Arrays function as dynamic lists. They are dynamic (have no fixed size) and can handle multiple data types. You can perform the following operations on them:

- **SLICING & JOINING:**
  
  - `slice(start, end)`: Returns a shallow copy of a portion of an array.
  
  - `join(separator)`: Joins all elements of an array into a string.

- **APPENDING & INSERTING:**
  
  - `push(item)`: Adds to the end.
  
  - `unshift(item)`: Adds to the beginning.
  
  - `splice(index, 0, item)`: Inserts at a specific index.

- **ITERATION:**
  
  - Standard `for` loop.
  
  - `forEach()` method.
  
  - `for...of` loop (modern standard).

- **INDEXING:** Zero-based indexing using square brackets `[]`.

Unlike in other languages, JavaScript does not have any other list-type data structures. To replicate Python Tuples, Java Arrays, or Python Lists in JavaScript will involve manipulation of arrays.

JavaScript

```
let fruits = ["Apple", "Banana"];

// Appending
fruits.push("Orange");

// Indexing
console.log(fruits[0]); // "Apple"

// Slicing
let citrus = fruits.slice(1, 3);

// Iterating
for (let fruit of fruits) {
    console.log(fruit);
}
```

### Dictionaries/Records

JavaScript uses Objects (or `Map`) to handle dictionary-style data (key value pairs).

JavaScript

```
let dictionary = {
    "key1": "value1",
    "key2": "value2"
};
console.log(dictionary["key1"]);
```

Objects and Arrays are Mutable. You can change their contents even if declared with `const` . However, Primitives are Immutable - strings and numbers cannot be changed in place; a new value must be created.

### Files

JavaScript running in the browser generally does not have direct access to the file system for security reasons (sandbox). But files can still be accessed using different methods depending on where it is running.

- **BROWSER:** Uses the `File API` to read files selected by the user via `<input type="file">`.

- **NODE.JS:** If running JS on a server, the `fs` (File System) module allows full read/write access.

JavaScript

```
const fs = require('fs');
let data = fs.readFileSync("data.txt", "utf8");
```

### Strings

Strings are immutable sequences of characters. They act as objects in JavaScript with in-built helper functions like: `substring()`, `replace()`, `toUpperCase()`, `trim`. They can also be made a bit more dynamic to fit variables in strings; these are called template literals. Template literals use the `` ` `` syntax.

```
let name = "World";
let greeting = `Hello, ${name}!`; // Template literal
```

---

##### Conversion

Being a weak language, JavaScript types can be converted both implicitly and explicitly.

- **IMPLICIT CONVERSION (COERCION):** JavaScript is famous for "type coercion," where it automatically converts types to make an operation work.

```js
let result = "5" - 2; // Result is 3 (String "5" coerced to Number)
let text = "5" + 2;   // Result is "52" (Number 2 coerced to String)
```

- **EXPLICIT CONVERSION (CASTING):** Furthermore, you can manually convert types using built-in wrapper functions like `String()`, `Number()`, or `Boolean()`24.

```js
let count = Number("10"); // Manually converts string to number
let val = String(500);    // Manually converts number to string
```

---

## Variables & Identifiers

JavaScript has three main ways to declare variables: `var`, `let`, and `const`.

### Scope

Scope determines the accessibility of variables.

- **GLOBAL SCOPE:** Accessible anywhere in the program.

- **FUNCTION SCOPE:** Accessible only within a function (initialised using `var`).

- **BLOCK SCOPE:** Accessible only within the nearest set of curly braces `{}` (initialised using `let` or `const`) .

```js
var globalScope = "I am visible to the whole program";

function checkScope() {
    if (true) {
        var functionScoped = "I am visible in the whole function";
        let blockScoped = "I am only visible in this if-block";
    }
    console.log(globalScope);     // Works
    console.log(functionScoped);  // Works
    console.log(blockScoped);     // Error: blockScoped is not defined
}
```

### Identifiers

Identifiers must start with a letter, underscore `_` or dollar sign `$`. Subsequent characters can be digits (0-9). JavaScript is case-sensitive and typically uses `camelCase`.

```js
const userName;
const _count;
const $value;
const abc123;
```

### Assignment

The basic assignment operator is `=`. Compound assignments allow an operation before assignment 34.

JavaScript

```js
let x = 10;
x += 5;     // (x = x + 5)
x -= 3;     // (x = x - 3)
x *= 2;     // (x = x * 2)
x /= 4;     // (x = x / 4)
x %= 4;     // (x = x % 4)
```

---

## Control Flow & Generators

### Branching

By default, JavaScript executes code top to bottom, left to right, but control flow statements let you change this order based on conditions, loops, or jumps.

### Branching

JavaScript uses standard branching statements. Which are used to execute code only if certain conditions are met. Key statements used for branching include:

- `if`, `else if`, `else`

- `switch` statements (useful for checking one variable against many values), `case`, `default`

```js
// If-else block
let age = 20;

if (age >= 50) {
    console.log("You are extremely old");
} else if (age >= 18) {
    console.log("You are an adult");
} else if (age > 13) {
    console.log("You are a teenager");
} else {
    console.log("You are a child");
}
```

```js
// Switch-case block
let day = "Monday";

switch (day) {
    case "Monday":
        console.log("Start of the week");
        break;
    case "Friday":
        console.log("Weekend is near");
        break;
    default:
        console.log("Midweek day");
}
```

Further statements can be used to alter the normal flow; these are called jump statements. They include `break`, which exits a loop or switch, `continue`, which skips to the next iteration, and `return`, which exits a function and optionally returns a value .

```js
for (let i = 0; i < 5; i++) {
    if (i === 2) continue; // skip iteration
    if (i === 4) break;    // exit loop
    console.log(i);
}
```

### Conditionals

Aside from `if` statements, JavaScript makes heavy use of the Ternary Operator for concise conditional logic.

```js
let age = 20;
// Condition ? ValueIfTrue : ValueIfFalse
let status = (age >= 18) ? "Adult" : "Minor";
```

- **If-Else:**

JavaScript

```js
let age = 20;
if (age >= 50) {
    console.log("You are extremely old");
} else if (age >= 18) {
    console.log("You are an adult");
} else {
    console.log("You are a child");
}
```

- **Switch:**

```js
let day = "Monday";
switch (day) {
    case "Monday":
        console.log("Start of the week");
        break;
    default:
        console.log("Midweek day");
}
```

### Iteration

These statements are used to repeat code until a condition is met. There are five main types of loops in JavaScript:

- **`for`**: Used to iterate a set amount of times.

```js
for (let i = 0; i < 3; i++) {
    console.log("Count:", i);
}
```

- **`while`**: Used to iterate indefinitely until a condition is met.

```js
let count = 0;
while (count < 3) {
    console.log("While count:", count);
    count++;
}
```

- **`do...while`**: Used to execute the target statement first before checking the condition to loop indefinitely until the condition has been met. The statement must run at least once.

```js
let num = 0;
do {
    console.log("Do-while num:", num);
    num++;
} while (num < 3);
```

- **`for...in`**: Used to iterate over object keys.

```js
const user = { name: 'Ore', age: 19, city: 'Glasgow' };

for (const key in user) {
    if (user.hasOwnProperty(key)) {
        console.log(`${key}: ${user[key]}`);
    }
}
```

- **`for...of`**: Used to iterate over iterable values like arrays.

```js
const fruits = ['apple', 'banana', 'cherry'];

for (const fruit of fruits) {
    console.log(fruit);
}
```

- **`for`**: Iterate a set amount of times.

- **`while`**: Iterate indefinitely until a condition is met.

- **`do...while`**: Execute at least once before checking the condition.

- **`for...in`**: Iterate over object keys.

- **`for...of`**: Iterate over iterable values (arrays, strings).

```js
for (let i = 0; i < 3; i++) console.log(i);

let count = 0;
while (count < 3) count++;

let fruits = ['apple', 'banana'];
for (const fruit of fruits) console.log(fruit);
```

### Generators

Generators are special functions that can be paused and resumed, allowing for custom iteration behavior. Unlike standard functions that run to completion, a generator yields control back to the caller using the `yield` keyword. They are defined using an asterisk (`function*`).

```js
function* numberGenerator() {
    yield 1;
    yield 2;
    yield 3;
}

const gen = numberGenerator();
console.log(gen.next().value); // 1
console.log(gen.next().value); // 2
```

---

## Object-Oriented Programming (OOP)

JavaScript is prototype-based, but ES6 introduced `class` syntax to make OOP more accessible.

### 1. Inheritance

Inheritance allows a class to acquire properties and methods of another class, promoting code reuse. In JavaScript, this is achieved using the `extends` keyword.

```js
class Animal {
    constructor(name) { this.name = name; }
    speak() { console.log(`${this.name} makes a noise.`); }
}

class Dog extends Animal {
    speak() { console.log(`${this.name} barks.`); } // Overriding
}
```

### 2. Encapsulation

Encapsulation hides internal state and requires all interaction to be performed through methods (getters/setters). Modern JavaScript supports private fields using the `#` prefix.

```js
class User {
    #password; // Private field

    constructor(username, password) {
        this.username = username;
        this.#password = password;
    }

    checkPassword(input) {
        return input === this.#password;
    }
}
```

### 3. Polymorphism

Polymorphism enables a single interface to represent different underlying forms.

- **Method Overriding:** As seen in the `Dog` class above, a subclass replaces the implementation of a parent method.

- **Method Overloading:** JavaScript does not support explicit method overloading (same function name, different parameters) like Java. Instead, it is simulated by checking the number or types of arguments inside a single function.

### 4. Abstraction

Abstraction hides implementation details and exposes only essential features. While JavaScript does not have an `abstract` keyword (unlike TypeScript), it can be simulated by throwing errors in base classes.

JavaScript

```js
class Shape {
    area() {
        throw new Error("Method 'area()' must be implemented.");
    }
}
```

### 5. Extension Methods

Extension Methods let you add new methods to existing types without altering their source code. In JavaScript, this is done by modifying the **Prototype**.

> **Warning:** Modifying built-in prototypes (like `Array.prototype`) is generally discouraged as it affects the global scope.

```js
// Adding a method to the String prototype
String.prototype.reverse = function() {
    return this.split('').reverse().join('');
};

console.log("hello".reverse()); // "olleh"
```

---

## Functions & Blocks

Sub-Programs are primarily functions in JavaScript.

```js
function add(a, b) { return a + b; }
const multiply = (a, b) => a * b;
```

### Parameter Passing

- **BY-VALUE:** Primitives are passed by value. Changing the parameter inside does not affect the original.

- **BY-REFERENCE:** Objects and Arrays are passed by reference. Changing a property inside affects the original.

```js
// By Value
let a = 5;
function test(x) { x = 10; }
test(a); // a is still 5

// By Reference
let data = { value: 3 };
function modify(obj) { obj.value = 10; }
modify(data); // data.value is now 10
```

---

## Asynchronous JavaScript

JavaScript is single-threaded, but it handles asynchronous operations (like fetching data from a server) using Promises and the `async`/`await` syntax.

### Promises

A Promise represents a value that may be available now, in the future, or never. It prevents "callback hell" by chaining operations.

```js
const fetchData = new Promise((resolve, reject) => {
    let success = true;
    if (success) {
        resolve("Data loaded");
    } else {
        reject("Network error");
    }
});

fetchData
    .then(data => console.log(data))
    .catch(error => console.error(error));
```

### Async / Await

Introduced in ES8, this syntax makes asynchronous code look and behave like synchronous code, improving readability.

JavaScript

```js
async function getUser() {
    try {
        let response = await fetchData; // Pauses until Promise resolves
        console.log(response);
    } catch (error) {
        console.log(error);
    }
}
```

 ---

## Ecosystem: Node.js, Browser, and Frameworks

### Runtime Environments

JavaScript can run in different environments, which provide different APIs.

1. **Browser JS:** The code runs in the client's browser. It has access to the DOM (`document`, `window`) to manipulate web pages but no direct file system access.

2. **Node.js:** A runtime that executes JavaScript on the server. It uses the `fs` module for file access but has no DOM42.

### Package Management (NPM)

**NPM** (Node Package Manager) is the standard registry for JavaScript software. It allows developers to install libraries (modules) via the command line (`npm install express`).

### Popular Frameworks

- **Express.js:** A minimal and flexible Node.js web application framework used for building backend servers and APIs.
  
  JavaScript
  
  ```js
  const express = require('express');
  const app = express();
  app.get('/', (req, res) => res.send('Hello World!'));
  ```

- **Electron:** A framework for building desktop applications using web technologies (HTML, CSS, JS). It combines Chromium (browser engine) and Node.js.

- **Tauri:** A lightweight alternative to Electron, built with Rust, that uses the underlying OS's webview to render the UI, resulting in smaller app sizes.

---

## TypeScript: A Brief Overview

TypeScript is a superset of JavaScript that adds **static typing**. It was created to address JavaScript's "loose" typing system, which can lead to runtime errors in large applications43.

### Key Differences

1. **Static Typing:** Types are checked at compile time, not runtime.

2. **Compilation:** TypeScript code must be "transpiled" into JavaScript before browsers or Node.js can execute it.

3. **Interfaces:** Defines contracts for the structure of objects (Pure abstraction).

### Syntax Example

TypeScript

```ts
// Explicit typing
let id: number = 5;
let username: string = "User1";

// Interface (Abstraction)
interface User {
    id: number;
    name: string;
}

function logUser(user: User): void {
    console.log(`User: ${user.name}`);
}
```

---

## Error Handling

Run-time errors occur during execution. JavaScript uses `try`, `catch`, and `finally` blocks to handle them gracefully.

```js
try {
    let result = someUndefinedFunction();
} catch (error) {
    console.log("Error: " + error.message);
} finally {
    console.log("Cleanup complete.");
}
```

Furthermore, you can create and throw your own custom errors using the `throw` keyword.

```js
function divide(a, b) {
    if (typeof a !== "number" || typeof b !== "number") {
        throw new TypeError("Both arguments must be numbers.");
    }
    if (b === 0) {
        throw new RangeError("Division by zero is not allowed.");
    }
    return a / b;
}

try {
    console.log(divide(10, 0));
}
catch (error) {
    console.error(`${error.name}: ${error.message}`);
}
```

**Common Errors:** `ReferenceError`, `TypeError`, `RangeError`, `SyntaxError`. You can also manually `throw` errors to enforce constraints.

| Error Type       | Description           |
| ---------------- | --------------------- |
| `ReferenceError` | Variable not declared |
| `TypeError`      | Invalid operation     |
| `RangeError`     | Value out of range    |
| `SyntaxError`    | Invalid syntax        |
| `URIError`       | Invalid URI handling  |
| `EvalError`      | Issues with `eval()`  |

```js
function divide(a, b) {
    if (b === 0) throw new RangeError("Division by zero");
    return a / b;
}
```

[*1st Year Project: University of Glasgow*]([UoG/How to learn a new language/HowToLearnJavaScript-OreAjibade.pdf at main · king525dev/UoG](https://github.com/king525dev/UoG/blob/main/How%20to%20learn%20a%20new%20language/HowToLearnJavaScript-OreAjibade.pdf))
