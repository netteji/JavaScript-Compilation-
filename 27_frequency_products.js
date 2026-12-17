// Frequency - Products
const subject = "Products";
const values = [2, 5, 2, 7];
const limit = 3;
console.log(values.reduce((a,x)=>(a[x]=(a[x]||0)+1,a),{}));
