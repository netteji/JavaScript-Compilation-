// Validation - Students
const subject = "Students";
const values = [3, 6, 3, 8];
const limit = 4;
function validate(n){if(!Number.isFinite(n)||n<0)throw new Error("Invalid value");return n;} console.log(validate(limit));
