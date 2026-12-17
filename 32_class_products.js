// Class - Products
const subject = "Products";
const values = [2, 5, 2, 7];
const limit = 3;
class Collection { constructor(items){this.items=items;} total(){return this.items.reduce((a,b)=>a+b,0);} } console.log(new Collection(values).total());
