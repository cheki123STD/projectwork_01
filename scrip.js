// Map page names to URLs
const pages = {
  "home": "index.html",
  "about us": "about.html",
  "menu": "menu.html",
  "table reservation": "reservation.html",
  "cancellation": "cancellation.html",
  "contact us": "contact.html"
};

// Select input and button
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

// ✅ Logout Popup Logic
const userIcon = document.getElementById("user-lap");
const logoutPopup = document.getElementById("logoutPopup");
const closeLogout = document.getElementById("closeLogout");
const cancelLogout = document.getElementById("cancelLogout");
const confirmLogout = document.getElementById("confirmLogout");

// Open popup
userIcon.addEventListener("click", () => {
  logoutPopup.style.display = "flex";
});

// Close popup
closeLogout.addEventListener("click", () => {
  logoutPopup.style.display = "none";
});

cancelLogout.addEventListener("click", () => {
  logoutPopup.style.display = "none";
});

// ✅ Redirect to login page after logout
confirmLogout.addEventListener("click", () => {
  window.location.href = "login.html";
});

// Close popup if clicked outside box
window.addEventListener("click", (e) => {
  if (e.target === logoutPopup) {
    logoutPopup.style.display = "none";
  }
});


// Trigger search on button click
searchBtn.addEventListener("click", () => {
  const query = searchInput.value.toLowerCase().trim();
  if (pages[query]) {
    window.location.href = pages[query]; // redirect to the page
  } else {
    alert("Page not found!");
  }
});

// Trigger search on pressing Enter
searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    searchBtn.click();
  }
});
