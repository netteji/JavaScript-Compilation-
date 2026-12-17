// Frequency - Orders
const subject = "Orders";
const values = [5, 8, 5, 10];
const limit = 6;
console.log(values.reduce((a,x)=>(a[x]=(a[x]||0)+1,a),{}));
