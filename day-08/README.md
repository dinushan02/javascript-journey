# Day 08 — JavaScript Arrays

## 📌 Overview

Welcome to **Day 8** of my JavaScript learning journey!

Today, I learned about **Arrays in JavaScript** — a fundamental concept that allows us to store multiple values in a single variable.

I practiced creating arrays, accessing elements using indexes, finding array length, adding and removing elements, and updating existing elements.

## 🎯 Learning Objectives

- Understand what arrays are.
- Learn how to create arrays.
- Access array elements using indexes.
- Understand zero-based indexing.
- Find the number of elements using `.length`.
- Add elements using `push()`.
- Remove elements using `pop()`.
- Update existing array elements.

## 📚 1. What Is an Array?

An array is a special variable that allows us to store multiple values in a single variable.

### Example

```javascript
const languages = [
    "Python",
    "JavaScript",
    "Java",
    "C",
    "PHP"
];

console.log(languages);
```

**Output:**

```text
[ 'Python', 'JavaScript', 'Java', 'C', 'PHP' ]
```

Instead of creating separate variables for each language, we can store everything inside one array.

## 📚 2. Accessing Array Elements

JavaScript arrays use **zero-based indexing**.

This means the first element starts at index `0`, the second element at index `1`, and so on.

### Example

```javascript
const languages = ["Python", "JavaScript", "Java", "C", "PHP"];

console.log(languages[0]);
console.log(languages[1]);
console.log(languages[2]);
```

**Output:**

```text
Python
JavaScript
Java
```

### Array Index Structure

| Index | Element |
|---|---|
| 0 | Python |
| 1 | JavaScript |
| 2 | Java |
| 3 | C |
| 4 | PHP |

**Important:** The first element is at index `0`, not index `1`.

## 📚 3. Finding Array Length

The `.length` property returns the total number of elements in an array.

### Example

```javascript
const languages = ["Python", "JavaScript", "Java", "C", "PHP"];

console.log(languages.length);
```

**Output:**

```text
5
```

The array contains five elements.

## 📚 4. Adding Elements to an Array

JavaScript provides the `push()` method to add an element to the end of an array.

### Example

```javascript
const languages = ["Python", "JavaScript"];

languages.push("Java");

console.log(languages);
```

**Output:**

```text
[ 'Python', 'JavaScript', 'Java' ]
```

The `push()` method adds the new element at the end of the array.

## 📚 5. Removing Elements from an Array

The `pop()` method removes the last element from an array.

### Example

```javascript
const languages = ["Python", "JavaScript", "Java"];

languages.pop();

console.log(languages);
```

**Output:**

```text
[ 'Python', 'JavaScript' ]
```

The `pop()` method removes the last element.

## 📚 6. Updating Array Elements

We can update an existing array element by accessing its index.

### Example

```javascript
const languages = ["Python", "JavaScript", "Java"];

languages[1] = "TypeScript";

console.log(languages);
```

**Output:**

```text
[ 'Python', 'TypeScript', 'Java' ]
```

Here, the element at index `1` was changed from `"JavaScript"` to `"TypeScript"`.

**Remember:** We use numeric indexes to access and update array elements.

## 💻 Practical Exercises

I completed the following five exercises to practice JavaScript arrays.

### Task 1 — Create an Array

Create an array containing four fruit names.

```javascript
const fruits = ["Apple", "Banana", "Orange", "Mango"];

console.log(fruits);
```

**Output:**

```text
[ 'Apple', 'Banana', 'Orange', 'Mango' ]
```

### Task 2 — Access Array Elements

Access the first, second, and last elements using their indexes.

```javascript
console.log(fruits[0]);
console.log(fruits[1]);
console.log(fruits[3]);
```

**Output:**

```text
Apple
Banana
Mango
```

### Task 3 — Find Array Length

Find the total number of elements in the array.

```javascript
console.log(fruits.length);
```

**Output:**

```text
4
```

### Task 4 — Add and Remove Elements

Add `"Grapes"` using `push()` and remove the last element using `pop()`.

```javascript
fruits.push("Grapes");

console.log(fruits);

fruits.pop();

console.log(fruits);
```

**Output:**

```text
[ 'Apple', 'Banana', 'Orange', 'Mango', 'Grapes' ]

[ 'Apple', 'Banana', 'Orange', 'Mango' ]
```

### Task 5 — Update an Array Element

Change `"Banana"` to `"Pineapple"` using its index.

```javascript
fruits[1] = "Pineapple";

console.log(fruits);
```

**Output:**

```text
[ 'Apple', 'Pineapple', 'Orange', 'Mango' ]
```

## 🧠 Important Concepts Learned

| Concept | Purpose |
|---|---|
| Array `[]` | Stores multiple values |
| Index | Accesses individual elements |
| `.length` | Returns the number of elements |
| `push()` | Adds an element to the end |
| `pop()` | Removes the last element |
| `array[index] = value` | Updates an existing element |

## 🐍 Python vs JavaScript

Since I am also learning Python, here is a simple comparison.

**Python — List**

```python
fruits = ["Apple", "Banana", "Orange", "Mango"]

print(fruits[0])

fruits.append("Grapes")

fruits.pop()

print(len(fruits))
```

**JavaScript — Array**

```javascript
const fruits = ["Apple", "Banana", "Orange", "Mango"];

console.log(fruits[0]);

fruits.push("Grapes");

fruits.pop();

console.log(fruits.length);
```

Both Python lists and JavaScript arrays allow us to store and work with multiple values.

## 🛠️ Technologies Used

- HTML5
- JavaScript
- Visual Studio Code

## 📂 Project Structure

```text
day-08/
│
├── index.html
├── script.js
└── README.md
```

## 🧠 What I Learned Today

- How to create JavaScript arrays.
- How to access elements using indexes.
- Why JavaScript uses zero-based indexing.
- How to find array length using `.length`.
- How to add elements using `push()`.
- How to remove elements using `pop()`.
- How to update array elements using indexes.
- The similarities between Python lists and JavaScript arrays.

## 🚀 My Progress

- [x] Day 1 — Introduction to JavaScript
- [x] Day 2 — Variables
- [x] Day 3 — Data Types
- [x] Day 4 — Operators
- [x] Day 5 — Conditional Statements
- [x] Day 6 — Loops
- [x] Day 7 — Functions
- [x] Day 8 — Arrays

## 📖 Next Step

**Day 9 — JavaScript Array Methods**

Continuing my learning journey by exploring more useful array methods and understanding how to work with array data more effectively.

---

⭐ Learning JavaScript one day at a time.

**Learn. Practice. Build. Grow.**