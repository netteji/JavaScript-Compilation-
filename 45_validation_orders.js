// Validation - Orders
const subject = "Orders";
const values = [5, 8, 5, 10];
const limit = 6;
function validate(n){if(!Number.isFinite(n)||n<0)throw new Error("Invalid value");return n;} console.log(validate(limit));
