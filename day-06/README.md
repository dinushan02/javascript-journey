<<<<<<< HEAD
# 🟨 JavaScript Day 6 — Loops

## 📚 What I Learned

Today I learned about **loops in JavaScript** and how they can be used to repeat a block of code multiple times.

Loops are useful when we need to perform the same operation repeatedly without writing the same code again and again.

---

## 🧠 Key Concepts

### 1. Why Loops?

Without a loop, printing numbers from 1 to 5 would require multiple statements:

```javascript
console.log(1);
console.log(2);
console.log(3);
console.log(4);
console.log(5);
```

With a loop:

```javascript
for (let i = 1; i <= 5; i++) {
    console.log(i);
}
```

Loops make repetitive tasks shorter, cleaner, and easier to maintain.

---

### 2. `for` Loop

The `for` loop is commonly used when we have a known counting or repetition pattern.

Basic syntax:

```javascript
for (initialization; condition; update) {
    // code to repeat
}
```

Example:

```javascript
for (let i = 1; i <= 5; i++) {
    console.log(i);
}
```

#### The Three Parts

```text
Initialization → let i = 1
Condition      → i <= 5
Update         → i++
```

The loop continues while the condition is true.

---

### 3. `while` Loop

A `while` loop repeatedly executes code while a condition is true.

Example:

```javascript
let i = 1;

while (i <= 5) {
    console.log(i);
    i++;
}
```

The condition is checked before each iteration.

---

### 4. `do...while` Loop

A `do...while` loop executes the code at least once before checking the condition.

Example:

```javascript
let i = 10;

do {
    console.log(i);
    i++;
} while (i < 5);
```

Even though `10 < 5` is false, the code inside `do` executes once.

#### Important Difference

```text
while
↓
Check condition
↓
Execute if true

do...while
↓
Execute first
↓
Check condition
```

---

### 5. `break`

The `break` statement immediately stops a loop.

Example:

```javascript
for (let i = 1; i <= 10; i++) {
    if (i === 7) {
        break;
    }

    console.log(i);
}
```

Output:

```text
1
2
3
4
5
6
```

When `i` becomes 7, the loop stops.

---

### 6. `continue`

The `continue` statement skips the current iteration and moves to the next iteration.

Example:

```javascript
for (let i = 1; i <= 5; i++) {
    if (i === 3) {
        continue;
    }

    console.log(i);
}
```

Output:

```text
1
2
4
5
```

#### `break` vs `continue`

| Statement  | Purpose                     |
| ---------- | --------------------------- |
| `break`    | Stops the entire loop        |
| `continue` | Skips the current iteration  |

---

## ⚠️ Infinite Loops

A loop can become infinite if its condition never becomes false.

Example:

```javascript
let i = 1;

while (i <= 5) {
    console.log(i);
}
```

The value of `i` never changes, so the condition remains true.

A correct version is:

```javascript
let i = 1;

while (i <= 5) {
    console.log(i);
    i++;
}
```

The update is important because eventually `i` becomes 6, making the condition `i <= 5` false.

---

## 🐍 Python vs JavaScript

Loops in Python and JavaScript follow the same basic programming idea, but their syntax is different.

**Python**

```python
for i in range(1, 6):
    print(i)
```

**JavaScript**

```javascript
for (let i = 1; i <= 5; i++) {
    console.log(i);
}
```

The fundamental idea is the same:

```text
Start
  ↓
Check condition
  ↓
Execute code
  ↓
Update
  ↓
Repeat
```

---

## 💻 Practice

For today's practice, I completed five loop exercises.

### 1. Print Numbers

Printed numbers from 1 to 10.

```javascript
for (let i = 1; i <= 10; i++) {
    console.log(i);
}
```

### 2. Even Numbers

Used the modulus `%` operator to identify even numbers.

```javascript
for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}
```

Output:

```text
2
4
6
8
10
```

### 3. Sum of Numbers

Calculated the sum of numbers from 1 to 5.

```javascript
let total = 0;

for (let i = 1; i <= 5; i++) {
    total += i;
}

console.log(`Total: ${total}`);
```

Output:

```text
Total: 15
```

### 4. Multiplication Table

Created a multiplication table for the number 5.

```javascript
const number = 5;

for (let i = 1; i <= 10; i++) {
    console.log(`${number} x ${i} = ${number * i}`);
}
```

Output:

```text
5 x 1 = 5
5 x 2 = 10
5 x 3 = 15
5 x 4 = 20
5 x 5 = 25
5 x 6 = 30
5 x 7 = 35
5 x 8 = 40
5 x 9 = 45
5 x 10 = 50
```

### 5. `break` Practice

Stopped a loop when the number reached 7.

```javascript
for (let i = 1; i <= 10; i++) {
    if (i === 7) {
        break;
    }

    console.log(i);
}
```

Output:

```text
1
2
3
4
5
6
```

---

## 🎯 What I Understood

Today I learned that loops allow JavaScript to repeat code efficiently.

I learned:

* `for` → repeat code using initialization, condition, and update
* `while` → repeat while a condition is true
* `do...while` → execute at least once before checking the condition
* `break` → stop the loop completely
* `continue` → skip the current iteration
* `%` → useful for identifying even and odd numbers
* `++` → increment a value by 1
* `+=` → shorthand for adding and assigning

### ⭐ Most Important Lesson

A loop repeatedly executes a block of code while its condition allows it to continue.

---

## 🔗 Concepts Combined

Day 6 allowed me to combine concepts from previous days:

```text
Variables
    ↓
Operators
    ↓
Conditions
    ↓
Loops
    ↓
Repeated Problem Solving
```

This helped me understand how different JavaScript fundamentals work together.

---

## 🚀 Next Step

**Day 7 — Functions**

Topics coming next:

* What is a function?
* Why functions are useful
* Function declaration
* Calling a function
* Parameters
* Arguments
* `return`
* Function scope basics
* Python functions vs JavaScript functions
* Practical function-based problems

## ✅ Status

**Day 6 — Completed 🚀**
=======
# 🟨 JavaScript Day 6 — Loops

## 📚 What I Learned

Today I learned about **loops in JavaScript** and how they can be used to repeat a block of code multiple times.

Loops are useful when we need to perform the same operation repeatedly without writing the same code again and again.

---

## 🧠 Key Concepts

### 1. Why Loops?

Without a loop, printing numbers from 1 to 5 would require multiple statements:

```javascript
console.log(1);
console.log(2);
console.log(3);
console.log(4);
console.log(5);
```

With a loop:

```javascript
for (let i = 1; i <= 5; i++) {
    console.log(i);
}
```

Loops make repetitive tasks shorter, cleaner, and easier to maintain.

---

### 2. `for` Loop

The `for` loop is commonly used when we have a known counting or repetition pattern.

Basic syntax:

```javascript
for (initialization; condition; update) {
    // code to repeat
}
```

Example:

```javascript
for (let i = 1; i <= 5; i++) {
    console.log(i);
}
```

#### The Three Parts

```text
Initialization → let i = 1
Condition      → i <= 5
Update         → i++
```

The loop continues while the condition is true.

---

### 3. `while` Loop

A `while` loop repeatedly executes code while a condition is true.

Example:

```javascript
let i = 1;

while (i <= 5) {
    console.log(i);
    i++;
}
```

The condition is checked before each iteration.

---

### 4. `do...while` Loop

A `do...while` loop executes the code at least once before checking the condition.

Example:

```javascript
let i = 10;

do {
    console.log(i);
    i++;
} while (i < 5);
```

Even though `10 < 5` is false, the code inside `do` executes once.

#### Important Difference

```text
while
↓
Check condition
↓
Execute if true

do...while
↓
Execute first
↓
Check condition
```

---

### 5. `break`

The `break` statement immediately stops a loop.

Example:

```javascript
for (let i = 1; i <= 10; i++) {
    if (i === 7) {
        break;
    }

    console.log(i);
}
```

Output:

```text
1
2
3
4
5
6
```

When `i` becomes 7, the loop stops.

---

### 6. `continue`

The `continue` statement skips the current iteration and moves to the next iteration.

Example:

```javascript
for (let i = 1; i <= 5; i++) {
    if (i === 3) {
        continue;
    }

    console.log(i);
}
```

Output:

```text
1
2
4
5
```

#### `break` vs `continue`

| Statement  | Purpose                     |
| ---------- | --------------------------- |
| `break`    | Stops the entire loop        |
| `continue` | Skips the current iteration  |

---

## ⚠️ Infinite Loops

A loop can become infinite if its condition never becomes false.

Example:

```javascript
let i = 1;

while (i <= 5) {
    console.log(i);
}
```

The value of `i` never changes, so the condition remains true.

A correct version is:

```javascript
let i = 1;

while (i <= 5) {
    console.log(i);
    i++;
}
```

The update is important because eventually `i` becomes 6, making the condition `i <= 5` false.

---

## 🐍 Python vs JavaScript

Loops in Python and JavaScript follow the same basic programming idea, but their syntax is different.

**Python**

```python
for i in range(1, 6):
    print(i)
```

**JavaScript**

```javascript
for (let i = 1; i <= 5; i++) {
    console.log(i);
}
```

The fundamental idea is the same:

```text
Start
  ↓
Check condition
  ↓
Execute code
  ↓
Update
  ↓
Repeat
```

---

## 💻 Practice

For today's practice, I completed five loop exercises.

### 1. Print Numbers

Printed numbers from 1 to 10.

```javascript
for (let i = 1; i <= 10; i++) {
    console.log(i);
}
```

### 2. Even Numbers

Used the modulus `%` operator to identify even numbers.

```javascript
for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}
```

Output:

```text
2
4
6
8
10
```

### 3. Sum of Numbers

Calculated the sum of numbers from 1 to 5.

```javascript
let total = 0;

for (let i = 1; i <= 5; i++) {
    total += i;
}

console.log(`Total: ${total}`);
```

Output:

```text
Total: 15
```

### 4. Multiplication Table

Created a multiplication table for the number 5.

```javascript
const number = 5;

for (let i = 1; i <= 10; i++) {
    console.log(`${number} x ${i} = ${number * i}`);
}
```

Output:

```text
5 x 1 = 5
5 x 2 = 10
5 x 3 = 15
5 x 4 = 20
5 x 5 = 25
5 x 6 = 30
5 x 7 = 35
5 x 8 = 40
5 x 9 = 45
5 x 10 = 50
```

### 5. `break` Practice

Stopped a loop when the number reached 7.

```javascript
for (let i = 1; i <= 10; i++) {
    if (i === 7) {
        break;
    }

    console.log(i);
}
```

Output:

```text
1
2
3
4
5
6
```

---

## 🎯 What I Understood

Today I learned that loops allow JavaScript to repeat code efficiently.

I learned:

* `for` → repeat code using initialization, condition, and update
* `while` → repeat while a condition is true
* `do...while` → execute at least once before checking the condition
* `break` → stop the loop completely
* `continue` → skip the current iteration
* `%` → useful for identifying even and odd numbers
* `++` → increment a value by 1
* `+=` → shorthand for adding and assigning

### ⭐ Most Important Lesson

A loop repeatedly executes a block of code while its condition allows it to continue.

---

## 🔗 Concepts Combined

Day 6 allowed me to combine concepts from previous days:

```text
Variables
    ↓
Operators
    ↓
Conditions
    ↓
Loops
    ↓
Repeated Problem Solving
```

This helped me understand how different JavaScript fundamentals work together.

---

## 🚀 Next Step

**Day 7 — Functions**

Topics coming next:

* What is a function?
* Why functions are useful
* Function declaration
* Calling a function
* Parameters
* Arguments
* `return`
* Function scope basics
* Python functions vs JavaScript functions
* Practical function-based problems

## ✅ Status

**Day 6 — Completed 🚀**
>>>>>>> dd15d23d5d1cbcecf8da6ca1899c5a2adc4be42d
