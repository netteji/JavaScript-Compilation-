// Validation - Books
const subject = "Books";
const values = [1, 4, 1, 6];
const limit = 2;
function validate(n){if(!Number.isFinite(n)||n<0)throw new Error("Invalid value");return n;} console.log(validate(limit));
