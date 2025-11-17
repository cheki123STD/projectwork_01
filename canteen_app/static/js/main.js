document.addEventListener("DOMContentLoaded", function () {

  /* ==============================
     HAMBURGER MENU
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
     TABLE SELECTION
  ============================== */
  const tables = document.querySelectorAll(".table");
  const tableInput = document.getElementById("tableNumber");

  tables.forEach(table => {
    table.addEventListener("click", () => {
      if (table.textContent === "15") {
        alert("Table 15 cannot be booked. It is always available.");
        return;
      }
      if (table.classList.contains("booked")) {
        alert("This table is already booked!");
        return;
      }
      tableInput.value = table.textContent;  // populate input automatically
    });
  });

  /* ==============================
     SHOW BOOKING SECTION ON BOOK NOW
  ============================== */
  const bookNowBtn = document.getElementById("bookNow");
  const bookingSection = document.getElementById("bookingSection");

  if (bookNowBtn && bookingSection) {
    bookNowBtn.addEventListener("click", () => {
      bookingSection.style.display = "block";  // show the booking form
      bookNowBtn.style.display = "none";       // hide Book Now button
      window.scrollTo({ top: bookingSection.offsetTop, behavior: "smooth" }); // scroll to form
    });
  }

  /* ==============================
     FINISH BOOKING → STORE DATA & REDIRECT
  ============================== */
  const finishBookingBtn = document.getElementById("finishBooking");
  const dateInput = document.getElementById("date");
  const durationInput = document.getElementById("duration");

  if (finishBookingBtn) {
    finishBookingBtn.addEventListener("click", () => {
      const tableNo = tableInput.value;
      const date = dateInput.value;
      const duration = durationInput.value;

      if (!tableNo || !date || !duration) {
        alert("Please fill in all booking details!");
        return;
      }

      if (tableNo === "15") {
        alert("Table 15 cannot be booked.");
        return;
      }

      // Save booking in localStorage
      let bookedTables = JSON.parse(localStorage.getItem("bookedTables")) || [];
      bookedTables.push({ table: tableNo, date: date, duration: duration });
      localStorage.setItem("bookedTables", JSON.stringify(bookedTables));

      // Save latest booking for confirmation page
      localStorage.setItem("latestBookingTable", tableNo);
      localStorage.setItem("latestBookingDate", date);
      localStorage.setItem("latestBookingDuration", duration);

      // Mark table visually as booked
      const tableElem = Array.from(tables).find(t => t.textContent === tableNo);
      if (tableElem) tableElem.classList.add("booked");

      // Redirect to confirmation page
      window.location.href = "confirmation.html";
    });
  }

  /* ==============================
     LOAD BOOKED TABLES ON PAGE LOAD
  ============================== */
  const bookedTables = JSON.parse(localStorage.getItem("bookedTables")) || [];
  bookedTables.forEach(item => {
    const tableElem = Array.from(tables).find(t => t.textContent === item.table);
    if (tableElem && item.table !== "15") {
      tableElem.classList.add("booked");
    }
  });

});
