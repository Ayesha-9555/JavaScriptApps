//Functions in js

//Without param
function showMsg() {
  console.log("Hi");
}
showMsg();

//with param
function sum(a, b) {
  //parameters
  let sum = a + b;
  console.log(sum);
}
sum(10, 20); //argument

//return a value from function
function mul(a, b) {
  return a * b; // in future we r using the value so we r usnig return
}
let mul1 = mul(10, 30);
console.log(mul1);

//Arrow funtion
//Arrow function without param

const arrowDemo = () => {
  console.log("arrow function demo");
};
arrowDemo(); //calling the function

//arrow function with param
const addNum = (a, b) => {
  console.log(a + b);
};
addNum(10, 40);

//In a simple way
const addNums = (a, b) => a + b;
let res = addNums(10, 20);
console.log(res);

//with return
const subNums = (a, b) => {
  return a - b;
};
let sub = subNums(20, 30);
console.log(sub);

const nums = (a, b) => {
  console.log("A value is", a);
  console.log("B value is", b);
};
// only two will be assigned nums(20, 30, 40, 50);
nums(20, 30);

//rest parameter
const nums1 = (a, b, ...c) => {
  //rest parameter must be last formal parameter
  console.log("A value is", a);
  console.log("B value is", b);
  console.log("C value is", ...c);
};
nums1(10, 20, 30, 40);
//(...a,b,c) not possible

//default parameter
const sumNums = (a, b = 20) => {
  console.log(a + b);
};
sumNums(20, 30); //if we assigned it will take assigned values .If not assigned default values are considered
//Default parameters are only applied at last param
