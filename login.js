// PROFILE ICON DROPDOWN
const profileIcon = document.getElementById("profileIcon");
const profilePopup = document.getElementById("profilePopup");
const logoutBtn = document.getElementById("logoutBtn");
const cancelBtn = document.getElementById("cancelBtn");

// Toggle popup on icon click
profileIcon.addEventListener("click", () => {
  profilePopup.style.display = profilePopup.style.display === "block" ? "none" : "block";
});

// Logout action
logoutBtn.addEventListener("click", () => {
  localStorage.clear(); // clear login info
  window.location.href = "{% url 'home' %}"; // redirect to login/home page
});

// Cancel action
cancelBtn.addEventListener("click", () => {
  profilePopup.style.display = "none"; // just hide popup
});

// Optional: hide popup if clicked outside
document.addEventListener("click", function(event) {
  if (!profileIcon.contains(event.target) && !profilePopup.contains(event.target)) {
    profilePopup.style.display = "none";
  }
});
