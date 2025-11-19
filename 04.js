//1

// let sum = 0;

// for (let i = 1; i <= 15; i++) {
//     if (i % 2 === 0 || i % 5 === 0) {
//         sum += i;
//     }
// }
// console.log(sum);

//2

// let num = 4
// for ( let i = 1; i <= 10; i++) {
//     console.log(`${num} * ${i} = ${num*i}`)
// }

//3

// for (let i = 1; i <= 5; i++) {
//     let row = '';
//     for (let j = 1; j <= i; j++) {
//         row += '* ';
//     }
//     console.log(row);
// }


//4

function isPerfectNumber(number) {
    let sum = 0; // Initialize sum to store the sum of divisors
    
    // Loop through numbers from 1 to (number - 1)
    for (let i = 1; i < number; i++) {
        if (number % i === 0) { // Check if i is a divisor
            sum += i; // Add the divisor to the sum
        }
    }
    
    // If the sum of divisors equals the original number, it's a perfect number
    if (sum === number) {
        console.log(number + " is a perfect number.");
    } else {
        console.log(number + " is not a perfect number.");
    }
}

// Test the function with the number 28
let number = 28;
isPerfectNumber(number);
