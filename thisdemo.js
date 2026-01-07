//this keyword
const emoInfo = {
  eFname: "Ayesha Farheen",
  eLname: "Shaik",
  fullName: function () {
    return this.eFname + " " + this.eLname;
  },
};
console.log(emoInfo.fullName());
//refering the current object we use this keyword
//we may create functions if we need existing var using this keyword
