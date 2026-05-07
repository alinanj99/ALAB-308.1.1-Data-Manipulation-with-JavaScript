// The initial numbers that must be verified.
const n1 = 10;
const n2 = 15;
const n3 = 20;
const n4 = 5;

// Part 1: Math Problems
// Check if all numbers are divisible by 5. Cache the result in a variable.
let results = (n1 % 5 === 0 && n2 % 5 === 0 && n3 % 5 === 0 && n4 & 5 === 0 && n5 % 5 == 0)
console.log(results)

// Check if the first number is larger than the last. Cache the result in a variable.
let larger = n1 > n4;
console.log(larger)

// Accomplish the following arithmetic chain: Subtract the first number from the second number. Multiply the result by the third number. Find the remainder of dividing the result by the fourth number.
let operator = ((n2 - n1) * n3) % n4;
console.log(operator)

// Change the way that isOver25 calculates so that we do not need to use the NOT operator (!) in other logic comparisons. Rename the variable as appropriate.
const underorequal25 = n1 <= 25 && n2 <= 25 && n3 <= 25 && n4 <= 25;
console.log(underorequal25)

// Part 2: Practical Math
const distance = 1500; 
const fuelbudget = 175; 
const fuelcostpergallon = 3; 

const miles55 = 55;
const miles60 = 60;
const miles75 = 75;

const mpg55 = 30;
const mpg60 = 28;
const mpg75 = 23;

const gallons55 = distance / mpg55;
const fuelcost55 = gallons55 * fuelcostpergallon;
const hours55 = distance / miles55;
const withinbudget55 = fuelcost55 <= fuelbudget;
console.log(gallons55)
console.log(fuelcost55)
console.log(hours55)
console.log(withinbudget55)

const gallons60 = distance / mpg55;
const fuelcost60 = gallons60 * fuelcostpergallon;
const hours60 = distance / miles60;
const withinbudget60 = fuelcost60 <= fuelbudget;
console.log(gallons60)
console.log(fuelcost60)
console.log(hours60)
console.log(withinbudget60)

const gallons75 = distance / mpg75;
const fuelcost75 = gallons75 * fuelcostpergallon;
const hours75 = distance / miles75;
const withinbudget75 = fuelcost75 <= fuelbudget;
console.log(gallons75)
console.log(fuelcost75)
console.log(hours75)
console.log(withinbudget75)

// Questions in Part 2:
// How many gallons of fuel will you need for the entire trip?
// Will your budget be enough to cover the fuel expense?
// How long will the trip take, in hours?

// Answers:
// Since the budget is $175, traveling at 55 mph, the entire trip requires 50 gallons and costs $150, which is within budget, and takes 27.27 hours.
// At 60 mph, the entire trip requires 53.57 gallons and costs $160.71, still within budget, and takes 25 hours.
// At 75 mph, the entire trip requires 65.22 gallons and costs $195.65, which exceeds the budget, although it is the fastest at 20 hours.
