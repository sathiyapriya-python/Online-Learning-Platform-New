// document.addEventListener("DOMContentLoaded", () => {
//     const loginForm = document.getElementById("loginForm");
//     const registerForm = document.getElementById("registerForm");
//     const showRegister = document.getElementById("showRegister");
//     const showLogin = document.getElementById("showLogin");
//     const formTitle = document.getElementById("formTitle");
    

//     // Toggle Forms
//     showRegister.addEventListener("click", (e) => {
//         e.preventDefault();
//         loginForm.classList.remove("active");
//         registerForm.classList.add("active");
//         formTitle.textContent = "Register";
//     });

//     showLogin.addEventListener("click", (e) => {
//         e.preventDefault();
//         registerForm.classList.remove("active");
//         loginForm.classList.add("active");
//         formTitle.textContent = "Login";
//     });
    
    
//     // Login Validation
//     loginForm.addEventListener("submit", (e) => {
//         e.preventDefault();
//         let valid = true;

//         const username = document.getElementById("loginUsername").value.trim();
//         const password = document.getElementById("loginPassword").value.trim();

//         document.getElementById("loginUsernameError").textContent = "";
//         document.getElementById("loginPasswordError").textContent = "";

//         if (username === "") {
//             document.getElementById("loginUsernameError").textContent = "Username is required";
//             valid = false;
//         }
//         if (password === "") {
//             document.getElementById("loginPasswordError").textContent = "Password is required";
//             valid = false;
//         }
//         function handleLogin() {
//       let email = document.getElementById("loginEmail").value;
//       let password = document.getElementById("loginPassword").value;
       
//        // Get registered user from localStorage
//       let storedUser = JSON.parse(localStorage.getItem("registeredUser"));

//       if(!storedUser){
//         alert("No user registered! Please register first.");
//         window.location.href = "register.html";
//         return;
//       }

//       if(email === storedUser.email && password === storedUser.password){
//         alert("Login successful! Welcome " + storedUser.name);
//         localStorage.setItem("loggedInUser", storedUser.name); // optional: save session
//         window.location.href = "index.html"; // redirect after login
//       } else {
//         alert("Invalid email or password!");
//       }
//     }
//     handleLogin();
        
//         // if (valid) {
//         //     //alert("Login successful!");
//         //     loginForm.reset();
//         // }
//     });

//     // Register Validation
//     registerForm.addEventListener("submit", (e) => {
//         e.preventDefault();
//         let valid = true;

//         const username = document.getElementById("registerUsername").value.trim();
//         const email = document.getElementById("registerEmail").value.trim();
//         const password = document.getElementById("registerPassword").value.trim();
//         if(username && email && password){
//         let user = { username, email, password };

//         // Save to localStorage
//         localStorage.setItem("registeredUser", JSON.stringify(user));

//         alert("Registration successful! Please login.");
//         window.location.href = "login.html"; // redirect to login page
//       } else {
//         alert("All fields are required!");
//       }
    

//         document.getElementById("registerUsernameError").textContent = "";
//         document.getElementById("registerEmailError").textContent = "";
//         document.getElementById("registerPasswordError").textContent = "";

//         if (username === "") {
//             document.getElementById("registerUsernameError").textContent = "Username is required";
//             valid = false;
//         }
//         if (email === "" || !/^[^ ]+@[^ ]+\.[a-z]{2,3}$/.test(email)) {
//             document.getElementById("registerEmailError").textContent = "Valid email is required";
//             valid = false;
//         }
//         if (password.length < 6) {
//             document.getElementById("registerPasswordError").textContent = "Password must be at least 6 characters";
//             valid = false;
//         }

//         if (valid) {
//             //alert("Registration successful!");
//             registerForm.reset();
//         }
//     });
        
// });
// Signup
function signup(username, password) {
  let users = JSON.parse(localStorage.getItem("users")) || [];
  if (users.find(u => u.username === username)) {
    alert("User already exists!");
    return;
  }
  users.push({ username, password });
  localStorage.setItem("users", JSON.stringify(users));
  alert("Signup successful! Please login.");
}

// Login
function login(username, password) {
  let users = JSON.parse(localStorage.getItem("users")) || [];
  let user = users.find(u => u.username === username && u.password === password);
  if (user) {
    localStorage.setItem("loggedInUser", username);
    alert("Login successful!");
    window.location.href = "index.html"; // redirect back to courses
  } else {
    alert("Invalid credentials!");
  }
}

// Logout
function logout() {
  localStorage.removeItem("loggedInUser");
  alert("Logged out!");
  window.location.href = "login.html"; // redirect back to login
}