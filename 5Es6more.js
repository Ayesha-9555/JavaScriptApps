//Multi line strings
//backtick syntax
let info = ` Vignan's Lara Institute of Technology & Science (VLITS) is a private engineering college 
  in Vadlamudi, Guntur, Andhra Pradesh, established in 2007, 
  known for quality technical education, affiliation with JNTUK, and 
  providing B.Tech/M.Tech programs in various engineering fields like CSE, Mechanical, etc., 
  focusing on rural transformation,
   digital learning, and holistic development with good placement opportunities.`;
console.log(info);
//string  interpolation
let firstName = "Ayesha";
let lastName = "Shaik";
console.log(`${firstName} ${lastName}`); //concatination
//Array destructing
let pName = ["Realme", "Lg", "vivo"];
let [brand1, brand2, brand3] = pName;
console.log(brand1);
console.log(brand2);
console.log(brand3);
//object destructing
const movieInfo = {
  movie: "bahubali",
  director: "rajamouli",
  producer: "Shobu",
};
let { movie, director, producer } = movieInfo;
console.log(movie);
console.log(producer);
console.log(director);
