// Validation - Products
const subject = "Products";
const values = [2, 5, 2, 7];
const limit = 3;
function validate(n){if(!Number.isFinite(n)||n<0)throw new Error("Invalid value");return n;} console.log(validate(limit));
