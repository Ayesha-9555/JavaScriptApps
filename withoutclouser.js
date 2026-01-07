//Without clouser
let counter = 1; //global variable
const counterResult = () => {
  let counter = 0; //local variable  is first priority within the function
  counter += 1;
  return counter;
};
console.log(counterResult());
console.log(counterResult());
console.log(counterResult());
console.log(counterResult());
