# Day 07 — JavaScript Functions

## 📌 Overview

Welcome to **Day 7** of my JavaScript learning journey!

Today, I learned about **Functions in JavaScript** — one of the most important concepts in programming.

Functions allow us to write reusable blocks of code, organize our programs, and avoid repeating the same instructions.

## 🎯 Learning Objectives

- Understand what functions are.
- Learn how to declare and call functions.
- Understand parameters and arguments.
- Work with multiple parameters.
- Understand the `return` statement.
- Learn the difference between `console.log()` and `return`.
- Create functions using conditions.
- Pass different arguments to the same function.

## 📚 1. What Is a Function?

A function is a reusable block of code designed to perform a particular task.

Instead of writing the same code repeatedly, we can write it once inside a function and call it whenever needed.

### Example

```javascript
function greet() {
    console.log("Hello, World!");
}

greet();
```

**Output:**

```text
Hello, World!
```

### Explanation

- `function` — Keyword used to declare a function.
- `greet` — Function name.
- `()` — Parentheses used for parameters.
- `{}` — Contains the function body.
- `greet()` — Calls or executes the function.

## 📚 2. Parameters and Arguments

**Parameters** are placeholders defined inside a function.

**Arguments** are the actual values passed when calling the function.

### Example

```javascript
function greet(name) {
    console.log("Hello " + name);
}

greet("Dinushan");
```

**Output:**

```text
Hello Dinushan
```

Here:
- `name` is the parameter.
- `"Dinushan"` is the argument.

## 📚 3. Multiple Parameters

A function can accept multiple parameters to perform more complex tasks.

### Example

```javascript
function add(a, b) {
    return a + b;
}

const result = add(10, 20);

console.log(result);
```

**Output:**

```text
30
```

Here:
- `a` and `b` are parameters.
- `10` and `20` are arguments.
- `return a + b` sends the calculated result back to the caller.

## 📚 4. The return Statement

The `return` statement sends a value back to the function caller.

It also immediately ends the function's execution.

### Example

```javascript
function square(number) {
    return number * number;
}

console.log(square(5));
```

**Output:**

```text
25
```

## 📚 5. console.log() vs return

These two are different and serve different purposes.

| `console.log()` | `return` |
|---|---|
| Displays information in the console. | Sends a value back to the caller. |
| Does not send a value back for further use. | Allows the returned value to be stored or reused. |
| Does not automatically end the function. | Immediately ends the function. |

### Example

```javascript
function first() {
    console.log(100);
}

function second() {
    return 100;
}

const result = second();

first();
console.log(result);
```

**Output:**

```text
100
100
```

## 📚 6. Functions with Conditional Statements

We can use `if`, `else if`, and `else` inside functions to make decisions.

### Example

```javascript
function checkAge(age) {
    if (age >= 18) {
        return "Adult";
    } else {
        return "Minor";
    }
}

console.log(checkAge(24));
console.log(checkAge(16));
```

**Output:**

```text
Adult
Minor
```

## 📚 7. Calling the Same Function Multiple Times

We can call a function multiple times with different arguments.

### Example

```javascript
function greet(name) {
    console.log("Hello " + name);
}

greet("Dinushan");
greet("Ram");
greet("Sam");
```

**Output:**

```text
Hello Dinushan
Hello Ram
Hello Sam
```

## 💻 Practical Exercises

I completed the following five exercises to practice JavaScript functions.

### Task 1 — Create a Greeting Function

```javascript
function greet(name) {
    console.log("Hello " + name);
}

greet("Dinushan");
```

### Task 2 — Add Two Numbers

```javascript
function add(a, b) {
    return a + b;
}

const result = add(10, 20);

console.log(result);
```

### Task 3 — Calculate the Square of a Number

```javascript
function square(number) {
    return number * number;
}

console.log(square(5));
```

### Task 4 — Check Age Eligibility

```javascript
function checkAge(age) {
    if (age >= 18) {
        return "Adult";
    } else {
        return "Minor";
    }
}

console.log(checkAge(24));
console.log(checkAge(16));
```

### Task 5 — Introduce Yourself

```javascript
function introduce(name, profession, skill) {
    console.log(`Hi, I'm ${name}.`);
    console.log(`I'm a ${profession}.`);
    console.log(`I'm currently learning ${skill}.`);
}

introduce("Dinushan", "Python Developer", "JavaScript");
```

## 📂 Project Structure

```text
day-07/
│
├── index.html
├── script.js
└── README.md
```

## 🛠️ Technologies Used

- HTML5
- JavaScript
- Visual Studio Code

## 🧠 What I Learned Today

- How to declare and call JavaScript functions.
- How to use parameters and arguments.
- How to work with multiple parameters.
- How to return values from functions.
- The difference between `console.log()` and `return`.
- How to use conditional statements inside functions.
- How to reuse a function with different arguments.

## 🐍 Python vs JavaScript

Since I am also learning Python, here is a simple comparison.

**Python:**

```python
def greet(name):
    print("Hello", name)

greet("Dinushan")
```

**JavaScript:**

```javascript
function greet(name) {
    console.log("Hello " + name);
}

greet("Dinushan");
```

Both languages support reusable functions, but their syntax is different.

## 🚀 My Progress

- [x] Day 1 — Introduction to JavaScript
- [x] Day 2 — Variables
- [x] Day 3 — Data Types
- [x] Day 4 — Operators
- [x] Day 5 — Conditional Statements
- [x] Day 6 — Loops
- [x] Day 7 — Functions

## 📖 Next Step

**Day 8 — JavaScript Arrays**

Continuing my journey by learning how to store and work with multiple values using arrays.

---

⭐ Learning JavaScript one day at a time. Consistency is the key!

**Learn. Practice. Build. Grow.**