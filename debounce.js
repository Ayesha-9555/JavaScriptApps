//request data gathering logic
let button = document.getElementById("demo");
let clickResult = document.getElementById("sample");
let triggerResult = document.getElementById("simple");
//business logic
let clickcount = 0;
let triggercount = 0;
function debounce(fn, delay) {
  let timer;
  return function () {
    clearTimeout(timer);
    timer = setTimeout(() => {
      fn();
    }, delay);
  };
}
const debounceRes = debounce(() => {
  triggercount++;
  triggerResult.innerHTML = `triggered ${triggercount}`;
}, 1000);
button.addEventListener("click", () => {
  clickcount++;
  clickResult.innerHTML = `User entered characters..${clickcount}`;
  debounceRes();
});
