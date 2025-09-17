// Signup Section
const SignupUsername = prompt("Create s username");
const SignupPassword = prompt("Create s password");

// Login Section
const loginUsername = prompt("Enter s username");
const loginPassword = prompt("Enter s username");

// Validate Login Credentials
if ("loginUsername === SignupUsername && loginPassword === SignupPassword"){
    alert("Login successfull!");
}else if("loginUsername !== SignupUsername && loginPassword !== SignupPassword"){
    alert("Both username and password are incorrect!");
}else if("loginUsername !== SignupUsername"){
    alert("Username is incorrect!");
}else if("loginPassword !== SignupPassword"){
   alert("Password is incorrect!"); 
}
