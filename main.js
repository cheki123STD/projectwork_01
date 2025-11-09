document.addEventListener("DOMContentLoaded", function () {

  /* ==============================
     HAMBURGER MENU CODE
  ============================== */
  const hamburger = document.getElementById("hamburgerMenu");
  const sidebar = document.getElementById("sidebarMenu");
  const menuLinks = document.querySelectorAll("#sidebarMenu a");

  if (hamburger && sidebar) {
    hamburger.addEventListener("click", () => {
      sidebar.classList.toggle("active");
    });

    menuLinks.forEach(link => {
      link.addEventListener("click", () => {
        sidebar.classList.remove("active");
      });
    });
  }

  /* ==============================
     RESERVATION SYSTEM
  ============================== */
  const bookNowBtn = document.getElementById('bookNow');
  const bookingSection = document.getElementById('bookingSection');
  const finishBooking = document.getElementById('finishBooking');
  const tables = document.querySelectorAll(".table");

  if (bookNowBtn) {
    bookNowBtn.addEventListener('click', () => {
      bookingSection.style.display = 'block';
      bookNowBtn.style.display = 'none';
    });
  }

  /* ==============================
     LOAD AND CLEAN BOOKINGS
     Ignore table 15
  ============================== */
  let bookedTables = JSON.parse(localStorage.getItem("bookedTables")) || [];
  const now = Date.now();

  bookedTables = bookedTables.filter(item => item.expiry > now && item.table !== "15");
  localStorage.setItem("bookedTables", JSON.stringify(bookedTables));

  const latestBookingTable = localStorage.getItem("latestBookingTable");

  /* ==============================
     DISPLAY TABLE STATUS
  ============================== */
  tables.forEach(table => {

    if (table.textContent === "15") {
      table.classList.remove("booked");
      table.classList.remove("my-booking");
      return;
    }

    const bookedItem = bookedTables.find(item => item.table === table.textContent);
    if (bookedItem) {
      table.classList.add("booked");
    } else {
      table.classList.remove("booked");
    }

    if (table.textContent === latestBookingTable) {
      table.classList.add("my-booking");
    } else {
      table.classList.remove("my-booking");
    }

    table.addEventListener("click", () => {
      if (table.classList.contains("booked")) {
        alert("This table is currently booked! Choose another table.");
        return;
      }
      document.getElementById("tableNumber").value = table.textContent;
    });
  });

  /* ==============================
     FINISH BOOKING
  ============================== */
  if (finishBooking) {
    finishBooking.addEventListener('click', () => {

      const tableNo = document.getElementById('tableNumber').value;
      const date = document.getElementById('date').value;
      const duration = document.getElementById('duration').value;

      if (!tableNo || !date || !duration) {
        alert("Fill in all booking details!");
        return;
      }

      if (tableNo === "15") {
        alert("Table 15 cannot be booked. It is always available.");
        return;
      }

      let durationMinutes = 0;
      switch (duration) {
        case "30 Minutes": durationMinutes = 30; break;
        case "1 Hour": durationMinutes = 60; break;
        case "1 Hour 30 Minutes": durationMinutes = 90; break;
        case "2 Hours": durationMinutes = 120; break;
      }

      const expiryTime = Date.now() + 30 * 1000; // ✅ 30 seconds for testing

      bookedTables.push({
        table: tableNo,
        date: date,
        duration: duration,
        expiry: expiryTime
      });

      localStorage.setItem("bookedTables", JSON.stringify(bookedTables));
      localStorage.setItem("latestBookingTable", tableNo);

      const table = Array.from(tables).find(t => t.textContent === tableNo);
      if (table) table.classList.add("booked", "my-booking");

      window.location.href = "acknowledgement.html";
    });
  }

  /* ==============================
     ✅ AUTO-UPDATE TABLE COLORS (RED → GREEN)
     ✅ FORCE 30s EXPIRY — TEST MODE
  ============================== */
  setInterval(() => {

    let bookedTables = JSON.parse(localStorage.getItem("bookedTables")) || [];
    const now = Date.now();

    bookedTables = bookedTables.map(item => {
      if (item.expiry > now + 30000) {
        item.expiry = now + 30000;
      }
      return item;
    });

    const newBooked = bookedTables.filter(item => item.expiry > now);
    localStorage.setItem("bookedTables", JSON.stringify(newBooked));

    tables.forEach(table => {
      if (table.textContent === "15") {
        table.classList.remove("booked");
        return;
      }

      const isBooked = newBooked.find(item => item.table === table.textContent);

      if (isBooked) {
        table.classList.add("booked");
      } else {
        table.classList.remove("booked");
      }
    });

  }, 1000); // ✅ checks every second

  /* ==============================
     SEARCH BAR FUNCTIONALITY
  ============================== */
  const searchInput = document.getElementById("searchInput");
  const searchBtn = document.getElementById("searchBtn");

  searchBtn.addEventListener("click", () => {
    const query = searchInput.value.trim().toLowerCase();

    switch(query) {
      case "home":
        window.location.href = "home.html"; break;
      case "about":
      case "about us":
        window.location.href = "about.html"; break;
      case "menu":
        window.location.href = "menu.html"; break;
      case "reservation":
        window.location.href = "reservation.html"; break;
      case "cancellation":
      case "cancel":
        window.location.href = "cancellation.html"; break;
      case "contact":
      case "contact us":
        window.location.href = "contact.html"; break;
      default:
        alert("Page not found. Please enter a valid option.");
        break;
    }
  });

  searchInput.addEventListener("keypress", function(e){
    if(e.key === "Enter") searchBtn.click();
  });

/* ==============================
   LOGOUT ICON FUNCTIONALITY
============================== */
const logoutPopup = document.getElementById("logoutPopup"); // the overlay
const userIcon = document.getElementById("user-lap");      // person icon
const closeLogout = document.getElementById("closeLogout");
const cancelLogout = document.getElementById("cancelLogout");
const confirmLogout = document.getElementById("confirmLogout");

// Initially hide popup (just in case CSS is wrong)
logoutPopup.style.display = "none";

// Show popup only when user clicks the icon
userIcon.addEventListener("click", () => {
  logoutPopup.style.display = "flex"; // flex centers it
});

// Close popup when clicking X or Cancel
closeLogout.addEventListener("click", () => {
  logoutPopup.style.display = "none";
});
cancelLogout.addEventListener("click", () => {
  logoutPopup.style.display = "none";
});

// Confirm logout → redirect to login page
confirmLogout.addEventListener("click", () => {
  localStorage.clear(); // clear session if needed
  window.location.href = "index.html"; // go to login page
});



  /* ==============================
     LOGO CLICK → HOME
  ============================== */
  const logoBtn = document.getElementById("logoBtn");
  logoBtn.addEventListener("click", () => window.location.href = "home.html");

});
