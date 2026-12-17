// Frequency - Courses
const subject = "Courses";
const values = [4, 7, 4, 9];
const limit = 5;
console.log(values.reduce((a,x)=>(a[x]=(a[x]||0)+1,a),{}));
