# 2nd_Week_intership-
# JavaScript ES6 Concepts & Functions

## Project Overview
This repository contains a collection of JavaScript exercises and examples demonstrating
core ES6 features and foundational function types. 

## Features & Concepts Covered
This project includes working code examples for the following JavaScript concepts:

**ES6 Features:**
* Block-scoping with `let` and `const`
  let and const (Block Scoping)
Before ES6, JavaScript only had var, which is function-scoped and prone to bugs (like variable hoisting).
 ES6 introduced let and const, which are block-scoped (meaning they only exist within the {} where they are defined).

let: Use this when you know the variable's value will change later.

const: Use this for variables that should not be reassigned. Note that if a const is an object or an array, 
its contents can still be modified, but the variable itself cannot be pointed to a new object or array.
* Arrow Functions and implicit returns
  Arrow Functions
Arrow functions provide a shorter syntax for writing function expressions. More importantly, they handle the this
keyword differently than regular functions. Arrow functions do not bind their own this; they inherit it from the
parent scope (lexical scoping).
* Object and Array Destructuring
  Destructuring allows you to unpack values from arrays, or properties from objects, into distinct, individual
   variables. It saves you from writing repetitive code to access nested data.
* Spread (`...`) and Rest (`...`) Operators
  They look exactly the same (...), but they do opposite things depending on where you use them.

Spread (Unpack): Takes an iterable (like an array or object) and expands it into individual elements. It is incredibly
useful for copying or merging arrays and objects.

Rest (Pack): Collects multiple elements and condenses them into a single array. It is primarily used in function 
parameters to handle an indefinite number of arguments.

**JavaScript Functions:**
* Function Declarations
  This is the most traditional way to define a function. It uses the function keyword, followed by a name,
   parameters, and the code block.

Key Characteristic: They are hoisted. This means JavaScript moves the function definition to the top of 
its scope before the code executes. Because of this, you can safely call a function declaration before
you actually write it in your code.
* Function Expressions
  A function expression involves creating a function and assigning it to a variable. The function itself
  is often "anonymous" (it doesn't have a name after the function keyword).

Key Characteristic: They are not hoisted. You cannot call a function expression before you define it.
JavaScript only knows about the variable, not the function inside it, until it reaches that exact line of code.
* Callback Functions
  A function expression involves creating a function and assigning it to a variable. The function itself is often
  "anonymous" (it doesn't have a name after the function keyword).

Key Characteristic: They are not hoisted. You cannot call a function expression before you define it. 
JavaScript only knows about the variable, not the function inside it, until it reaches that exact line of code.




Synchronous vs. Asynchronous Execution: Understanding single-threaded JavaScript and non-blocking background tasks.

Callbacks: Passing functions as arguments to manage delayed execution.

Promises: Managing asynchronous states (Pending, Resolved, Rejected) and avoiding "Callback Hell" using .then() and .catch().

Async/Await: Writing clean, sequential-looking asynchronous code and utilizing try/catch blocks for robust error interception.

The Fetch API: Communicating with external web servers and handling HTTP response statuses.

Concurrent API Requests: Using Promise.all() to trigger multiple asynchronous network calls simultaneously for maximum performance.

Dynamic DOM Manipulation: Injecting API data directly into HTML, managing application state globally (cart arrays, active filters), and attaching event listeners to user inputs.
