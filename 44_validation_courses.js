// Validation - Courses
const subject = "Courses";
const values = [4, 7, 4, 9];
const limit = 5;
function validate(n){if(!Number.isFinite(n)||n<0)throw new Error("Invalid value");return n;} console.log(validate(limit));
