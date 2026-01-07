//call Method
const pInfo = {
  pdetails: function (rating, price) {
    return this.pid + " " + this.pname + " " + rating + " " + price;
  },
};
const product = {
  pid: 1001,
  pname: "realme",
};
console.log(pInfo.pdetails.call(product, 4, 20000));
