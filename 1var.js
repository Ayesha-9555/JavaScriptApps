//variables in java script
var pname = "Realme";

//ES6 keywords
let pdisc = "Awesome product";
const price = 30000;

//Drawbacks of var
var pname = "Samsung"; //redeclaration possible
console.log(pname);
for (var i = 1; i <= 10; i++) {
  console.log("inner i value:" + i);
}
console.log("outer i value:", i);
//let pdisc = "awesome"; error occured redeclaration not possible
const pan_card = 123456789;
console.log(pan_card);
