// Simple Grade Checker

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


// Simple Eligibility Checker

const age = 24;
const hasID = true;

if (age >= 18 && hasID) {
    console.log("Eligible");
} else {
    console.log("Not eligible");
}