// Class - Students
const subject = "Students";
const values = [3, 6, 3, 8];
const limit = 4;
class Collection { constructor(items){this.items=items;} total(){return this.items.reduce((a,b)=>a+b,0);} } console.log(new Collection(values).total());
