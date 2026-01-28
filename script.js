
// STEP 2: Logical AND (&&)
// Scenario: Exam Entry


// Student age
let age = 19;

// Fee status
let feePaid = true;

// Condition: Age must be 18+ AND fee must be paid
if (age >= 18 && feePaid === true) {
    console.log("Exam Entry: Allowed");
} else {
    console.log("Exam Entry: Not Allowed");
}

// Explanation:
// age >= 18 → true
// feePaid === true → true
// true && true → true (Allowed)



// STEP 3: Logical OR (||)
// Scenario: User Login


// Login details
let emailCorrect = false;
let phoneCorrect = true;

// Condition: Email OR Phone must be correct
if (emailCorrect || phoneCorrect) {
    console.log("Login Status: Login Successful");
} else {
    console.log("Login Status: Login Failed");
}

// Explanation:
// emailCorrect → false
// phoneCorrect → true
// false || true → true (Login allowed)



// STEP 4: Logical NOT (!)
// Scenario: Website Access


// User block status
let isBlocked = false;

// NOT operator reverses the value
if (!isBlocked) {
    console.log("Website Access: Allowed");
} else {
    console.log("Website Access: Denied");
}

// Explanation:
// isBlocked = false
// !false → true (Access allowed)



// STEP 5: Combined Logical Operators
// Scenario: Special Discount

// User conditions
let isLoggedIn = true;
let isPremium = false;
let hasCoupon = true;

// Condition:
// Logged in AND (Premium OR Coupon)
if (isLoggedIn && (isPremium || hasCoupon)) {
    console.log("Discount Status: Discount Applied");
} else {
    console.log("Discount Status: No Discount");
}

// Explanation:
// isLoggedIn → true
// isPremium || hasCoupon → false || true → true
// true && true → true (Discount applied)



// STEP 6: Practice Task


// Try changing values above and observe results
// Example:
// age = 16 → Exam Entry will be Not Allowed
// feePaid = false → Exam Entry will be Not Allowed
// phoneCorrect = false → Login will fail
// isBlocked = true → Website access denied
