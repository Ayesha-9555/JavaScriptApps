//apply method
const sInfo = {
  //sname: "Ayesha",
  //sroll: 1001,

  studentDetails: function (phno, qualification) {
    return this.sname + " " + this.sroll + " " + phno + " " + qualification;
  },
};
const student = {
  sname: "Ayesha",
  sroll: 1001,
};
//console.log(sInfo.studentDetails(9052920029, "Btech"));
console.log(sInfo.studentDetails.apply(student, [9581049555, "btech"]));
//in apply method we use [ ] to write th arguments in function
//when there are more arguments we use apply
//imp call() and apply()
