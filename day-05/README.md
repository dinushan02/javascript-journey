# 🟨 JavaScript Day 5 — Conditional Statements

## 📚 What I Learned

Today I learned about **conditional statements** in JavaScript and how they allow a program to make decisions based on whether a condition is `true` or `false`.

Conditional statements are an important part of programming because they allow JavaScript to execute different blocks of code depending on different conditions.

---

## 🧠 Key Concepts

### 1. `if` Statement

The `if` statement executes a block of code when a condition is `true`.

```javascript
const age = 24;

if (age >= 18) {
    console.log("Adult");
}
```

Since `age >= 18` is true, the output is:

```text
Adult
```

---

### 2. `else` Statement

The `else` block executes when the `if` condition is `false`.

```javascript
const age = 16;

if (age >= 18) {
    console.log("Adult");
} else {
    console.log("Minor");
}
```

Output:

```text
Minor
```

---

### 3. `else if` Statement

`else if` allows us to check additional conditions when the previous condition is `false`.

```javascript
const marks = 82;

if (marks >= 90) {
    console.log("Grade A");
} else if (marks >= 75) {
    console.log("Grade B");
} else if (marks >= 50) {
    console.log("Grade C");
} else {
    console.log("Fail");
}
```

Output:

```text
Grade B
```

JavaScript checks the conditions from top to bottom and executes the first matching block.

---

## 🔍 How Conditional Statements Work

The basic decision-making flow is:

```text
Condition
    ↓
Is it true?
    ↓
  Yes → Execute the corresponding block
    ↓
  No  → Check the next condition
    ↓
No conditions are true
    ↓
Execute the `else` block
```

---

## 🔗 Conditions with Comparison Operators

Conditional statements commonly use comparison operators.

Examples:

```javascript
const age = 24;

if (age >= 18) {
    console.log("Adult");
}
```

Common comparison operators:

| Operator | Meaning                  |
| -------- | ------------------------ |
| `>`      | Greater than              |
| `<`      | Less than                 |
| `>=`     | Greater than or equal to  |
| `<=`     | Less than or equal to     |
| `===`    | Strictly equal            |
| `!==`    | Strictly not equal        |

---

## 🔗 Conditions with Logical Operators

Logical operators can be used to combine multiple conditions.

### AND `&&`

Both conditions must be true.

```javascript
const age = 24;
const hasID = true;

if (age >= 18 && hasID) {
    console.log("Eligible");
}
```

Output:

```text
Eligible
```

### OR `||`

At least one condition must be true.

```javascript
const hasEmail = false;
const hasPhone = true;

if (hasEmail || hasPhone) {
    console.log("Contact information available.");
}
```

---

## 🪆 Nested `if`

An `if` statement can also be placed inside another `if` statement.

```javascript
const age = 24;
const hasID = true;

if (age >= 18) {
    if (hasID) {
        console.log("Access granted.");
    }
}
```

Nested conditions should be used when they make the logic easier to understand.

---

## 🐍 Python vs JavaScript

Conditional statements are conceptually similar in Python and JavaScript.

**Python**

```python
age = 24

if age >= 18:
    print("Adult")
else:
    print("Minor")
```

**JavaScript**

```javascript
const age = 24;

if (age >= 18) {
    console.log("Adult");
} else {
    console.log("Minor");
}
```

### Main Syntax Difference

Python uses indentation to define code blocks:

```python
if age >= 18:
    print("Adult")
```

JavaScript uses curly braces `{ }`:

```javascript
if (age >= 18) {
    console.log("Adult");
}
```

---

## 💻 Practice

For today's practice, I created two small JavaScript programs:

### 1. Simple Grade Checker

The program checks marks and displays the appropriate grade.

```javascript
const marks = 82;

if (marks >= 90) {
    console.log("Grade A");
} else if (marks >= 75) {
    console.log("Grade B");
} else if (marks >= 50) {
    console.log("Grade C");
} else {
    console.log("Fail");
}
```

Output:

```text
Grade B
```

### 2. Simple Eligibility Checker

The program checks whether a person is eligible based on their age and whether they have an ID.

```javascript
const age = 24;
const hasID = true;

if (age >= 18 && hasID) {
    console.log("Eligible");
} else {
    console.log("Not eligible");
}
```

Output:

```text
Eligible
```

---

## 🎯 What I Understood

The main lesson from today is that conditional statements allow JavaScript to make decisions.

I learned:

* `if` → executes code when a condition is true
* `else if` → checks another condition when the previous condition is false
* `else` → executes when all previous conditions are false
* `&&` → requires both conditions to be true
* `||` → requires at least one condition to be true
* Comparison operators can be used to create conditions
* Conditions are evaluated from top to bottom in an `if` / `else if` / `else` chain

### ⭐ Most Important Lesson

JavaScript evaluates a condition as `true` or `false` and uses that result to decide which block of code to execute.

---

## 🚀 Next Step

**Day 6 — JavaScript Loops**

Topics coming next:

* `for` loop
* `while` loop
* `do...while` loop
* Loop conditions
* Incrementing counters
* Repeating tasks
* Practical loop problems

## ✅ Status

**Day 5 — Completed 🚀**