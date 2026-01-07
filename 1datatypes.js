//datatypes in javascript (single line comments)
var empid = 1001;
console.log(typeof empid); //number

var emobilenumber = 9555356564;
console.log(typeof emobilenumber);

var esalary = 45000.99;
console.log(typeof esalary);
//data types like int,float,double comes under number data type

var ename = "mahesh";
console.log(typeof ename);

var contr_e = true;
console.log(typeof contr_e);

var pf;
console.log(typeof pf);
//data types are number,string,boolean,undefined,object,bigint,Symbol

var esi = null;
console.log(typeof esi);

var designation = ["HR", "Manager", "developer"];
console.log(typeof designation); //array

var customer_info = {
  cid: 2001,
  cname: "ayesha",
  cloc: "Guntur",
};
console.log(typeof customer_info); //dict=object
// objects are null,array,dict

//Advanced Data types(EC6)
var tcs_turnover = BigInt(123456789123456789);
console.log(typeof tcs_turnover);

var prod_name = Symbol("Samsung");
var prod_name1 = Symbol("Samsung");
console.log(typeof prod_name);
console.log(prod_name == prod_name1);
