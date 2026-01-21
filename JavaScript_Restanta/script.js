// ============================================
// JavaScript Fundamentals Test - Starter Code
// ============================================
// Write your code in the designated areas below
// Use the browser console (F12) to debug

// Custom console that displays in the page
const consoleOutput = document.getElementById('consoleOutput');

function logToPage(message, type = 'log') {
    const p = document.createElement('p');
    p.textContent = `> ${message}`;
    if (type === 'error') p.classList.add('error');
    if (type === 'info') p.classList.add('info');
    consoleOutput.appendChild(p);
    consoleOutput.scrollTop = consoleOutput.scrollHeight;

    // Also log to browser console
    console.log(message);
}

// ============================================
// QUESTION 17: isEven Arrow Function
// ============================================
// Write an arrow function called isEven that:
// - Takes a number as a parameter
// - Returns true if even, false if odd
//
// Example: isEven(4) should return true
//          isEven(7) should return false

// TODO: Write your isEven arrow function here:
//HERE IS THE CODEE!
const isEven = num => num % 2 === 0;   

// Test for Question 17
document.getElementById('checkEvenBtn').addEventListener('click', () => {
    const num = parseInt(document.getElementById('numberInput').value);
    const resultElement = document.getElementById('evenResult');

    if (isNaN(num)) {
        resultElement.textContent = 'Please enter a valid number';
        return;
    }

    // Check if isEven function exists
    if (typeof isEven === 'function') {
        const result = isEven(num);
        resultElement.textContent = `isEven(${num}) = ${result}`;
        logToPage(`isEven(${num}) = ${result}`);
    } else {
        resultElement.textContent = 'isEven function is not defined yet!';
        logToPage('Error: isEven function is not defined', 'error');
    }
});


// ============================================
// QUESTION 18: Event Listener
// ============================================
// Write code that:
// - Selects the button with id "submitBtn"
// - Adds a click event listener
// - Logs "Button clicked!" to the console

// TODO: Write your event listener code here:

const button = document.getElementById('submitBtn');

button.addEventListener("click", (event) => {
    console.log("The Submit button was clicked.");
});

// ============================================
// QUESTION 19: Async/Await & Fetch
// ============================================
// Complete the async function to:
// - Fetch data from the URL
// - Parse the JSON response
// - Return the parsed data
// - Handle errors with try/catch

// TODO: Complete this async function:

async function getUsers() {
    // Write your code here:
  



}

// Test for Question 19
document.getElementById('fetchBtn').addEventListener('click', async () => {
    const outputElement = document.getElementById('usersOutput');
    outputElement.textContent = 'Fetching...';
    logToPage('Attempting to fetch users...', 'info');

    try {
        const users = await getUsers();
        if (users) {
            outputElement.textContent = JSON.stringify(users, null, 2);
            logToPage('Successfully fetched users!');
        } else {
            outputElement.textContent = 'No data returned. Check your getUsers function.';
            logToPage('No data returned from getUsers()', 'error');
        }
    } catch (error) {
        outputElement.textContent = `Error: ${error.message}`;
        logToPage(`Fetch error: ${error.message}`, 'error');
    }
});


