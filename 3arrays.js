//Arrays in JavaScript

//ways to create array
let p_name = ["Realme", "Lg", "Vivo", "Samsung"]; //literal syntax array start from 0
let prices = new Array(20000, 40000, 15000, 25000); //object syntax

//To get array values
console.log(p_name[3]); //one value using index number
for (let name of p_name) {
  //all values using for of
  console.log(name);
}
//using for each
let names = p_name.forEach((val) => {
  console.log(val);
}); //call back function :Function logic within another function

//To add elements we use push(),unshift(),splice()
p_name.push("Oneplus"); //last
console.log(p_name);
p_name.unshift("Poko"); //begining
console.log(p_name);
p_name.splice(2, 0, "Oppo", "Moto"); //add element at required place
console.log(p_name);
//(where to place,which to delete,names to insert)

//to remove elements we can use pop(),shift(),splice()
p_name.pop(); //last
for (let name of p_name) {
  console.log(name);
}
p_name.shift(); //start
for (let name of p_name) {
  console.log(name);
}
p_name.splice(2, 1); //2val
console.log(p_name);
/*delete p_name[2];//we can delete value but memory will not be remove
console.log(p_name);*/

//Portion of an array=sl(icing
//we use slice()
console.log(p_name.slice(2, 4)); //start=include,last=not include
console.log(p_name.slice(-4, -2));

//To Search we can use index of(),lastIndexof(),find()
console.log(p_name.indexOf("Realme")); //left to right serching
//console.log(p_name.lastIndexOf) right to left

//Sort
console.log(p_name.sort());
console.log(p_name.reverse());

//Array advanced methods(ES6+)
//reduce
let sum = prices.reduce((total, val) => {
  return total + val;
});
console.log(sum);
//map
let offerPrice = prices.map((value) => {
  return value - 5000;
});
console.log(offerPrice);

//to concat
let p_name1 = ["lenevo", "hp"];
console.log(p_name.concat(p_name1));

//spread operator
let brands = [...p_name, ...p_name1];
console.log(brands);
//rest =all remaining values
// spread=used to concatnate without using concatnation operator
