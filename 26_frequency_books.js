// Frequency - Books
const subject = "Books";
const values = [1, 4, 1, 6];
const limit = 2;
console.log(values.reduce((a,x)=>(a[x]=(a[x]||0)+1,a),{}));
