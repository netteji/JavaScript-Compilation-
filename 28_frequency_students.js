// Frequency - Students
const subject = "Students";
const values = [3, 6, 3, 8];
const limit = 4;
console.log(values.reduce((a,x)=>(a[x]=(a[x]||0)+1,a),{}));
