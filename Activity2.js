
// BMI Comparison Challenge

// ----- Data Set 1 -----. Start with the following data 
// (same as in Challenge #1):

// Store Mark's mass and height in variables.

// Store John's mass and height in variables.

// Use the BMI formula to calculate Mark's BMI and John's BMI:
//  (mass in kg, height in meters) 

let markMass =78;
let markHeight = 1.69;
let johnMass = 92;
let johnHeight = 1.95;

// Calculate BMI
let markBMI = markMass / (markHeight ** 2);
let johnBMI = johnMass / (johnHeight ** 2);

// Compare BMIs with if/else
if (markBMI > johnBMI) {
  console.log(`Mark's BMI (${markBMI.toFixed(1)}) is higher than John's (${johnBMI.toFixed(1)})!`);
} else if (johnBMI > markBMI) {
  console.log(`John's BMI (${johnBMI.toFixed(1)}) is higher than Mark's (${markBMI.toFixed(1)})!`);
} else {
  console.log(`Mark and John have the same BMI (${markBMI.toFixed(1)})!`);
}


// ----- Data Set 2 -----
markMass = 95;
markHeight = 1.88;
johnMass = 85;
johnHeight = 1.76;

// Calculate BMI
markBMI = markMass / (markHeight ** 2);
johnBMI = johnMass / (johnHeight ** 2);

// Compare BMIs with if/else
if (markBMI > johnBMI) {
  console.log(`Mark's BMI (${markBMI.toFixed(1)}) is higher than John's (${johnBMI.toFixed(1)})!`);
} else if (johnBMI > markBMI) {
  console.log(`John's BMI (${johnBMI.toFixed(1)}) is higher than Mark's (${markBMI.toFixed(1)})!`);
} else {
  console.log(`Mark and John have the same BMI (${markBMI.toFixed(1)})!`);
}
