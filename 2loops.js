//Loops in java script

//For loop
for (let i = 1; i <= 10; i++) {
  console.log("The number is :" + i);
}

//While
let j = 1;
while (j <= 10) {
  console.log(j);
  j++;
}

//do while
let k = 1;
do {
  console.log(k);
  k++;
} while (k <= 10);

//New Loops in ES6
//They are for-in and for-of
// These loops are used to retrive data from iterabels(array,string,object)
console.log("New loops");
const p_names = ["Realme", "Samsung", "Oppo", "Vivo"];
//for(let variable of (from))
for (let names of p_names) {
  //prints the values in the array
  console.log(names);
}
/*for (let name in p_names) {
  console.log(p_name[name]);
}*/

let emp_info = {
  eid: 1001,
  ename: "Ayesha",
  esal: 70000,
  eloc: "Guntur",
};
for (let info in emp_info) {
  console.log(emp_info[info]);
}

//How to retrive from String
let clg_name = "Vignan";
for (let ch of clg_name) {
  console.log(ch); //we can use in ,as printing clg_name[ch]
}
