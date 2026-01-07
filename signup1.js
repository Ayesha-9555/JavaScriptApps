function validation() {
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;
  let confirmpassword = document.getElementById("confirmpassword").value;
  let mobile = document.getElementById("mobile").value;
  let dob = document.getElementById("dob").value;
  let address = document.getElementById("address").value;
  let qualification = document.getElementById("qualification").value;

  // REGEX patterns
  let passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,12}$/;
  let mobileRegex = /^[0-9]{10}$/;

  // Username
  if (username == "") {
    alert("Please enter username");
    return false;
  }

  // Password
  if (!passwordRegex.test(password)) {
    alert(
      "Password must be 8–12 characters and include uppercase, lowercase, and number"
    );
    return false;
  }

  // Confirm password
  if (password !== confirmpassword) {
    alert("Passwords do not match");
    return false;
  }

  // Mobile number
  if (!mobileRegex.test(mobile)) {
    alert("Mobile number must be exactly 10 digits");
    return false;
  }

  // DOB
  if (dob == "") {
    alert("Please select date of birth");
    return false;
  }

  // Address
  if (address == "") {
    alert("Please enter address");
    return false;
  }

  // Qualification
  if (qualification == "") {
    alert("Please select qualification");
    return false;
  }

  alert("Registration successful!");
  return true;
}
