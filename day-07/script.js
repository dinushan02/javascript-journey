// Task 1 — Greeting Function

function greet(name) {
    console.log("Hello " + name);
}

greet("Dinushan");


// Task 2 — Addition Function

function add(a, b) {
    return a + b;
}

const result = add(10, 20);

console.log(result);


// Task 3 — Square Function

function square(number) {
    return number * number;
}

console.log(square(5));


// Task 4 — Age Checker

function checkAge(age) {
    if (age >= 18) {
        return "Adult";
    } else {
        return "Minor";
    }
}

console.log(checkAge(24));
console.log(checkAge(16));


// Task 5 — Portfolio Skill Function

function introduce(name, profession, skill) {
    console.log(`Hi, I'm ${name}.`);
    console.log(`I'm a ${profession}.`);
    console.log(`I'm currently learning ${skill}.`);
}

introduce("Dinushan", "Python Developer", "JavaScript");