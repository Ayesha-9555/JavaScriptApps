//objects in js
const movieInfo = {
  title: "Akhanda2",
  hero: "Balayya",
  director: "Boyapati",
};
//How to get director name
console.log(movieInfo.director);
console.log(movieInfo["hero"]);
//for in
for (let info in movieInfo) {
  console.log(movieInfo[info]);
}
//Advanced methods
//Object.keys
Object.keys(movieInfo).forEach((key) => {
  console.log(key);
});
//Object.values
Object.values(movieInfo).forEach((values) => {
  console.log(values);
});
//Object.entries
Object.entries(movieInfo).forEach((entry) => {
  console.log(entry[0] + " " + entry[1]);
});
for (let [info, infoval] of Object.entries(movieInfo)) {
  console.log(info + " " + infoval);
}
//nested object
const myObj = {
  name: "John",
  age: 30,
  cars: [
    { name: "Ford", models: ["Fiesta", "Focus", "Mustang"] },
    { name: "BMW", models: ["320", "X3", "X5"] },
    { name: "Fiat", models: ["500", "Panda"] },
  ],
};
console.log(myObj.cars[0].models);
//cart object
const cartItems = {
  product: [
    { pid: 1001, pname: "drone", price: 1500 },
    { pid: 1002, pname: "Ac", price: 30000 },
  ],
  shippingAddress: { street: "lr colony", area: "Guntur", pincod: 522003 },
  userinfo: { name: "Ayesha", id: 101 },
};
console.log(cartItems.userinfo.name);
