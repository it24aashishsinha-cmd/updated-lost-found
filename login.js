const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const toggleForm = document.getElementById("toggleForm");
const toggleFormBack = document.getElementById("toggleFormBack");
const formTitle = document.getElementById("form-title");

//  Sign Up 
toggleForm.addEventListener("click", () => {
  loginForm.style.display = "none";
  signupForm.style.display = "block";
  formTitle.textContent = "Sign Up";
});

//  Sign In
toggleFormBack.addEventListener("click", () => {
  signupForm.style.display = "none";
  loginForm.style.display = "block";
  formTitle.textContent = "Sign In";
});

// Sign Up form
signupForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("signupEmail").value;
  const password = document.getElementById("signupPassword").value;

  let users = JSON.parse(localStorage.getItem("users") || "[]");
  // Checking  user exists or not
  if(users.find(u => u.email === email)){
    alert("User already exists!");
    return;
  }

  users.push({ email, password });
  localStorage.setItem("users", JSON.stringify(users));
  alert("Sign Up Successful! You can now log in.");
  signupForm.reset();
  signupForm.style.display = "none";
  loginForm.style.display = "block";
  formTitle.textContent = "Sign In";
});

// Login
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  let users = JSON.parse(localStorage.getItem("users") || "[]");
  const user = users.find(u => u.email === email && u.password === password);

  if(user){
    alert("Login Successful!");
    // Redirect to main page
    window.location.href = "index.html";
  } else {
    alert("Invalid email or password!");
  }
});
// Display logged-in user
const userEmailSpan = document.getElementById("userEmail");
const logoutBtn = document.getElementById("logoutBtn");

const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
if(loggedInUser && userEmailSpan){
  userEmailSpan.textContent = loggedInUser.email;
} else {
  // Redirect to login if no user
  window.location.href = "login.html";
}

// Logout functionality
if(logoutBtn){
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("loggedInUser");
    window.location.href = "login.html";
  });
}

