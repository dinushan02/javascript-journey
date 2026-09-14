# 🟨 JavaScript Day 4 — Operators

## 📚 What I Learned

Today I learned about **operators in JavaScript** and how they are used to perform calculations, assign values, compare values, and combine conditions.

An operator is a symbol or keyword that tells JavaScript to perform an operation on one or more values.

---

## 🧠 Key Concepts

### 1. Arithmetic Operators

Arithmetic operators are used to perform mathematical calculations.

| Operator | Meaning        | Example  |
| -------- | -------------- | -------- |
| `+`      | Addition       | `10 + 5` |
| `-`      | Subtraction    | `10 - 5` |
| `*`      | Multiplication | `10 * 5` |
| `/`      | Division       | `10 / 5` |
| `%`      | Remainder      | `10 % 3` |
| `**`     | Exponentiation | `2 ** 3` |

Example:

```javascript
const income = 50000;
const expense = 15000;

const remainingBalance = income - expense;

console.log(remainingBalance);
```

Output:

```text
35000
```

---

### 2. Assignment Operator

The `=` operator is used to assign a value to a variable.

```javascript
const name = "Dinushan";
```

With a `let` variable, we can assign a new value:

```javascript
let age = 24;

age = 25;
```

`=` means assignment. It does not mean comparison.

---

### 3. Comparison Operators

Comparison operators compare values and return a Boolean value: `true` or `false`.

| Operator | Meaning                  |
| -------- | ------------------------ |
| `>`      | Greater than              |
| `<`      | Less than                 |
| `>=`     | Greater than or equal to  |
| `<=`     | Less than or equal to     |
| `===`    | Strictly equal            |
| `!==`    | Strictly not equal        |

Example:

```javascript
const income = 50000;
const remainingBalance = 35000;

console.log(income > remainingBalance);
```

Output:

```text
true
```

---

### 4. Strict Equality `===`

The `===` operator checks both the value and data type.

```javascript
console.log(30 === 30);
```

Output:

```text
true
```

But:

```javascript
console.log(30 === "30");
```

Output:

```text
false
```

Because:

```text
30    → number
"30"  → string
```

**Important Rule:** Prefer `===` when comparing values for equality in JavaScript.

---

### 5. Loose Equality `==`

JavaScript also has the `==` operator.

```javascript
console.log(30 == "30");
```

This can return:

```text
true
```

because `==` can perform type coercion before comparing values.

The main difference is:

```text
=== → strict equality
==  → loose equality
```

---

### 6. Logical Operators

Logical operators are used to combine or reverse conditions.

| Operator | Meaning |
| -------- | ------- |
| `&&`     | AND     |
| `\|\|`   | OR      |
| `!`      | NOT     |

**AND `&&`** — Both conditions must be true.

```javascript
const age = 18;
const isWorking = true;

console.log(age >= 18 && isWorking);
```

Output:

```text
true
```

**OR `||`** — At least one condition must be true.

```javascript
console.log(true || false);
```

Output:

```text
true
```

**NOT `!`** — Reverses a Boolean value.

```javascript
console.log(!true);
```

Output:

```text
false
```

---

### 7. Increment Operator `++`

The `++` operator increases a value by 1.

```javascript
let count = 1;

count++;

console.log(count);
```

Output:

```text
2
```

This is equivalent to:

```javascript
count = count + 1;
```

---

### 8. Decrement Operator `--`

The `--` operator decreases a value by 1.

```javascript
let count = 5;

count--;

console.log(count);
```

Output:

```text
4
```

---

### 9. Assignment Shortcut Operators

JavaScript provides shorthand operators for updating values.

For example:

```javascript
let savings = 10000;

savings += 5000;

console.log(savings);
```

Output:

```text
15000
```

This:

```javascript
savings += 5000;
```

is shorthand for:

```javascript
savings = savings + 5000;
```

Other examples include:

```javascript
score -= 2;
score *= 2;
score /= 2;
```

---

## 🐍 Python vs JavaScript

Many arithmetic operators are similar in Python and JavaScript.

**Python**

```python
10 + 5
10 - 5
10 * 5
10 / 5
10 % 3
10 ** 2
```

**JavaScript**

```javascript
10 + 5
10 - 5
10 * 5
10 / 5
10 % 3
10 ** 2
```

One important difference is equality.

Python commonly uses:

```python
10 == 10
```

JavaScript commonly uses:

```javascript
10 === 10
```

JavaScript also has `==`, which performs loose equality and may convert types during comparison.

---

## 💻 Practice

For today's practice, I created a small **Personal Finance Calculator** using JavaScript operators.

The program demonstrates:

* Subtraction
* Modulus
* Comparison
* Strict equality
* Logical AND
* Increment
* Assignment shortcuts

```javascript
// Arithmetic Operator
const income = 50000;
const expense = 15000;
const remainingBalance = income - expense;

console.log("Remaining Balance:", remainingBalance);

// Modulus Operator
const remainder = 200 % 30;

console.log("Remainder:", remainder);

// Comparison Operator
console.log("Is income greater than balance?", income > remainingBalance);

// Strict Equality Operator
console.log("Is 30 strictly equal to '30'?", 30 === "30");

// Logical AND Operator
let age = 18;
let isWorking = true;

console.log(
    "Is eligible?",
    age >= 18 && isWorking
);

// Increment Operator
let count = 1;

count++;

console.log("Count:", count);

// Assignment Operator
let savings = 10000;

savings += 5000;

console.log("Savings:", savings);
```

---

## 🎯 What I Understood

The main lessons from today are:

* `=` → assigns a value
* `+`, `-`, `*`, `/` → perform arithmetic
* `%` → returns the remainder
* `>` and `<` → compare values
* `===` → checks value and type
* `!==` → checks strict inequality
* `&&` → AND
* `||` → OR
* `!` → NOT
* `++` → increases by 1
* `--` → decreases by 1
* `+=`, `-=`, `*=`, `/=` → shorthand assignment operators

### ⭐ Most Important Lesson

`=` assigns a value, while `===` compares values and their types.

---

## 🚀 Next Step

**Day 5 — Conditional Statements**

Topics coming next:

* `if`
* `else`
* `else if`
* Conditions
* Boolean expressions
* Nested conditions
* Practical decision-making programs

## ✅ Status

**Day 4 — Completed 🚀**