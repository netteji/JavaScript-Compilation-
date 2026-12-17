// Class - Courses
const subject = "Courses";
const values = [4, 7, 4, 9];
const limit = 5;
class Collection { constructor(items){this.items=items;} total(){return this.items.reduce((a,b)=>a+b,0);} } console.log(new Collection(values).total());
