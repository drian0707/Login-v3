let username;
let password;

let myBtn = document.querySelector(".btn");

myBtn.addEventListener("click", function () {
  username = document.querySelector(".user").value.trim();
  password = document.querySelector(".pass").value.trim();

  if (username === "" || password === "") {
    document.querySelector(".error").textContent = "Fill all fields!";
    document.querySelector(".error").style.color = "red";
    return; // ❗ stop execution
  }

  // save sa localStorage
  localStorage.setItem("username", username);
  localStorage.setItem("password", password);

  // show modal only if valid
  document.querySelector(".modal-container").style.display = "block";

  document.querySelector(".username").textContent = `username: ${username}`;
  document.querySelector(".password").textContent = `password: ${password}`;
});

let buttons = document.querySelector(".btn-2");

buttons.addEventListener("click", function () {
  document.querySelector(".modal-container").style.display = "none";

  // redirect to login
  window.location.href = "../login-page/login.html";
});