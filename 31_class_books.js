// Class - Books
const subject = "Books";
const values = [1, 4, 1, 6];
const limit = 2;
class Collection { constructor(items){this.items=items;} total(){return this.items.reduce((a,b)=>a+b,0);} } console.log(new Collection(values).total());
