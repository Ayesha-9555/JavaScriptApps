//event logic
function sample() {
  alert("HI");
}
let btnval = document.getElementById("demo");
btnval.addEventListener("click", sample);
function sample1() {
  alert("Hello");
}
let buttonval = document.getElementById("demo1");
buttonval.addEventListener("click", sample1);

//mouse hover
let headerval = document.getElementById("head");
const mousehover = () => {
  headerval.style.color = "blue";
};
let mouseout = () => {
  headerval.style.color = "black";
};
headerval.addEventListener("mouseover", mousehover);
headerval.addEventListener("mouseout", mouseout);
let inputvalue = document.getElementById("ip");
let pval = document.getElementById("p1");
const inpval = () => {
  let userval = inputvalue.Value;
  pval.textContent = userval;
};
inputvalue.addEventListener("inputvalue", inputlogic);
