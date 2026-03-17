/**

 * SECTION 1: DECISION MAKING (if-else)

 */



/**

 * Task 1: Leap Year Checker

 * Logic: Divisible by 4, but not by 100 unless also divisible by 400.

 */

function isLeapYear(year) {

    if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {

        return `${year} is a leap year.`;

    } else {

        return `${year} is not a leap year.`;

    }

}



/**

 * Task 2: Ticket Pricing

 * Logic: Categorize price based on age brackets.

 */

function getTicketPrice(age) {

    if (age <= 12) {

        return "Ticket Price: $10 (Child)";

    } else if (age >= 13 && age <= 17) {

        return "Ticket Price: $15 (Teenager)";

    } else if (age >= 18) {

        return "Ticket Price: $20 (Adult)";

    } else {

        return "Invalid age.";

    }

}



/**

 * SECTION 2: RECURSION

 */



/**

 * Task 3: Fibonacci Sequence

 * Logic: F(n) = F(n-1) + F(n-2)

 */

function fibonacci(n) {

    // Base cases

    if (n === 0) return 0;

    if (n === 1) return 1;

    

    // Recursive call

    return fibonacci(n - 1) + fibonacci(n - 2);

}



/**

 * Task 4: Palindrome Checker

 * Logic: Recursively compare first and last characters after cleaning the string.

 */

function isPalindrome(str) {

    // Standardize string: remove non-alphanumeric and lowercase

    const cleanStr = str.toLowerCase().replace(/[^a-z0-9]/g, "");



    function checkRecursive(s) {

        // Base case: if length is 0 or 1, it's a palindrome

        if (s.length <= 1) return true;

        

        // If outer characters don't match, fail immediately

        if (s[0] !== s[s.length - 1]) return false;

        

        // Recursive step: slice off the edges and check the middle

        return checkRecursive(s.slice(1, -1));

    }



    return checkRecursive(cleanStr);

}



/**

 * TEST CASES / DEMONSTRATION

 */

console.log("--- Leap Year Checker ---");

console.log(isLeapYear(2024)); 

console.log(isLeapYear(2100));



console.log("\n--- Ticket Pricing ---");

console.log(getTicketPrice(10));

console.log(getTicketPrice(25));



console.log("\n--- Fibonacci Sequence ---");

console.log(`Fibonacci(6): ${fibonacci(6)}`); // Should be 8



console.log("\n--- Palindrome Checker ---");

console.log(`'Racecar' is palindrome: ${isPalindrome("Racecar")}`);

console.log(`'Hello' is palindrome: ${isPalindrome("Hello")}`);
