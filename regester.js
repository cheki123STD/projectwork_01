document.getElementById("registerForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const user = document.getElementById("regUser").value.trim();
  const pass = document.getElementById("regPass").value.trim();

  localStorage.setItem("username", user);
  localStorage.setItem("password", pass);

  alert("Registration successful!");
  window.location.href = "login.html";
});
