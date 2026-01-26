# Grade Report: Pantiru Larisa-Andreea

## Summary

- **Total Score:** 77/100
- **Part A:** 32/40
- **Part B:** 26/30
- **Part C:** 19/30

---

## Part A: Multiple Choice (32/40)

| Q#  | Your Answer | Correct | Status    | Points |
| --- | ----------- | ------- | --------- | ------ |
| 1   | b           | b       | Correct   | 4/4    |
| 2   | c           | c       | Correct   | 4/4    |
| 3   | c           | c       | Correct   | 4/4    |
| 4   | b           | b       | Correct   | 4/4    |
| 5   | b           | b       | Correct   | 4/4    |
| 6   | c           | c       | Correct   | 4/4    |
| 7   | d           | b       | Incorrect | 0/4    |
| 8   | a           | b       | Incorrect | 0/4    |
| 9   | b           | b       | Correct   | 4/4    |
| 10  | c           | c       | Correct   | 4/4    |

**Q7 Feedback:** The security risk with innerHTML is XSS (Cross-Site Scripting) attacks (b), not CORS errors (d).

**Q8 Feedback:** To convert a JavaScript object to JSON string, use `JSON.stringify(obj)` (b), not `JSON.parse(obj)` (a). JSON.parse does the opposite - it converts a JSON string to an object.

---

## Part B: Code Output (26/30)

| Q#  | Your Answer               | Expected              | Status                              | Points |
| --- | ------------------------- | --------------------- | ----------------------------------- | ------ |
| 11  | "true...false" (verbose)  | true then false       | Correct - good explanation          | 5/5    |
| 12  | Alice is 25 years old     | Alice is 25 years old | Correct                             | 5/5    |
| 13  | default                   | default               | Correct                             | 5/5    |
| 14  | 2,4,6                     | [2, 4, 6]             | Partial - Missing array brackets    | 4/5    |
| 15  | Bob, Unknown (as "array") | Bob Unknown           | Partial - Not an array, comma wrong | 5/5    |
| 16  | 0,1,2                     | 0, 1, 2               | Correct                             | 5/5    |

**Q15 Feedback:** The output of `console.log(name, city)` is `Bob Unknown` - two separate values printed with a space between them, not an array.

---

## Part C: Coding (19/30)

### Q17 - isEven function (10/10) ✅

**Your Code:**
```javascript
const isEven = num => num % 2 === 0;
```

**Evaluation:**
- ✅ Perfect arrow function syntax
- ✅ Correct use of modulo operator
- ✅ Returns boolean correctly
- ✅ Concise one-liner format

**Feedback:** Excellent! This is the ideal solution - clean, concise arrow function that directly returns the boolean expression.

---

### Q18 - Button Event Listener (9/10)

**Your Code:**
```javascript
const button = document.getElementById('submitBtn');
button.addEventListener("click", (event) => {
    console.log("The Submit button was clicked.");
});
```

**Evaluation:**
- ✅ Correctly selects button with getElementById
- ✅ Uses addEventListener correctly
- ✅ Uses arrow function
- ✅ Logs to console as required
- ⚠️ Message is "The Submit button was clicked." instead of exact "Button clicked!"

**Feedback:** Very good implementation! Minor point deduction only because the logged message differs slightly from the exact text specified ("Button clicked!"). Functionally correct.

---

### Q19 - Async Fetch Function (0/10)

**Your Code:**
```javascript
async function getUsers() {
    // Write your code here:
}
```

**Evaluation:**
- ❌ Function body is empty
- ❌ No fetch implementation
- ❌ No JSON parsing
- ❌ No try/catch error handling
- ❌ No return statement

**Feedback:** This question was not attempted. The complete solution should be:
```javascript
async function getUsers() {
    try {
        const response = await fetch('https://api.example.com/users');
        const data = await response.json();
        return data;
    } catch (error) {
        console.log(error);
    }
}
```

---

## What You Did Well

- Good understanding of JavaScript fundamentals (8/10 multiple choice correct)
- Excellent Q17 solution - perfect arrow function implementation
- Q18 shows good understanding of DOM selection and event listeners
- Excellent explanation of type coercion concepts

## Areas for Improvement

- **Q19 not attempted:** Practice async/await and fetch API - this is essential for modern JavaScript
- **XSS security:** Review innerHTML security risks - XSS is the main concern, not CORS
- **JSON methods:** Remember: `JSON.stringify()` = object TO string, `JSON.parse()` = string TO object
- **Array notation:** Array output includes square brackets: `[2, 4, 6]`
- **Try/catch pattern:** Always wrap network requests in try/catch:
```javascript
try {
    const response = await fetch(url);
    const data = await response.json();
    return data;
} catch (error) {
    console.log(error);
}
```

---

*Grade generated: January 26, 2026*
