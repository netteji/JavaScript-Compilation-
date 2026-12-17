// Class - Orders
const subject = "Orders";
const values = [5, 8, 5, 10];
const limit = 6;
class Collection { constructor(items){this.items=items;} total(){return this.items.reduce((a,b)=>a+b,0);} } console.log(new Collection(values).total());
