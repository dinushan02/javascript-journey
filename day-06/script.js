// Print Numbers

for (let i = 1; i <= 10; i++) {
    console.log(i);
}


// Even Numbers

for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}


// Sum of Numbers

let total = 0;

for (let i = 1; i <= 5; i++) {
    total += i;
}

console.log(`Total: ${total}`);


// Multiplication Table

const number = 5;

for (let i = 1; i <= 10; i++) {
    console.log(`${number} x ${i} = ${number * i}`);
}


// Break

for (let i = 1; i <= 10; i++) {
    if (i === 7) {
        break;
    }

    console.log(i);
}


