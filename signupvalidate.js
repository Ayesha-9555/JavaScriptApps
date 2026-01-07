//validation logic
function validate() {
  //request data gathering logic
  let user_name = document.getElementById("usrname").value; //in ("id")
  let password = document.getElementById("pass").value;
  let confirm_password = document.getElementById("cnfpass").value;
  let mobile_no = document.getElementById("mobile").value;
  let email = document.getElementById("email").value;
  let regex = /[a-z][A-Z]/; //regular expression;
  let mbregex = /[0-9]{10}/;
  //validation logic
  if (user_name == "") {
    alert("Please enter username.");
    return false; //stop form submission
  }
  if (password == "") {
    alert("please enter password.");
    return false;
  }
  if (password.length < 8 || password.length > 12) {
    alert("password should be minimum 8 characters and maximum 12 characters");
    return false;
  }
  /*.test() checks if password matches regex
➡️ ! means NOT matching*/
  if (!regex.test(password)) {
    alert(
      "password should be combination of alpha(small letters,capital letters)"
    );
    return false;
  }
  if (confirm_password != password) {
    alert("password not matched");
    return false;
  }
  if (mobile_no == "") {
    alert("please enter mobile number");
    return false;
  }
  // if(mobile_no.length <10){
  //     alert("mobile number should be 10 digits");
  //     return false;
  // }
  if (!mbregex.test(mobile_no)) {
    alert("Mobile number should contain only 10 digits");
    return false;
  }
  if (email == "") {
    alert("please enter email");
  }
  //Checks if email contains .com
  if (!email.includes(".com")) {
    alert("plese enter valid email");
  }

  return true;
}
/*document → refers to the HTML page

getElementById("usrname") → finds the input box whose id="usrname"

.value → gets the text typed inside that input box

let user_name → stores that text in a variable called user_name*/

//let passwordPattern = /^(?=.*[a-z])(?=.*[A-Z]).+$/;
