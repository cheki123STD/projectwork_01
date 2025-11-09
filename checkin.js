
document.addEventListener("DOMContentLoaded", function() {
  const bookingInfo = document.getElementById("bookingInfo");
  const tableLayout = document.getElementById("tableLayout");

  // Back arrow to go back to reservation page
  const backArrow = document.getElementById("backArrow");
  backArrow.addEventListener("click", () => {
    window.location.href = "reservation.html";
  });

  // Load latest booking info from localStorage
  const tableNo = localStorage.getItem("latestBookingTable");
  const bookingDate = localStorage.getItem("latestBookingDate");
  const bookingDuration = localStorage.getItem("latestBookingDuration");

  // Display latest booking info only if data exists
  if (tableNo && bookingDate && bookingDuration) {
    bookingInfo.innerHTML = `
      <p><b>Table Number:</b> ${tableNo}</p>
      <p><b>Date:</b> ${bookingDate}</p>
      <p><b>Duration:</b> ${bookingDuration}</p>
    `;
  } else {
    bookingInfo.innerHTML = "<p>No booking details found.</p>";
  }

  // Load all booked tables
  let bookedTables = JSON.parse(localStorage.getItem("bookedTables")) || [];
  const bookedTableNumbers = bookedTables.map(item => item.table);

  // Create table layout (16 tables)
  for (let i = 1; i <= 16; i++) {
    const div = document.createElement("div");
    div.classList.add("table");
    div.textContent = i;

    if (bookedTableNumbers.includes(i.toString())) {
      div.classList.add("booked");
      div.addEventListener("click", () => {
        alert(`Table ${i} is already booked! Please choose another table.`);
      });
    } else {
      div.addEventListener("click", () => {
        alert(`Table ${i} is available.`);
      });
    }

    tableLayout.appendChild(div);
  }

  // Back button at the bottom
  const backBtn = document.getElementById("backBtn");
  backBtn.addEventListener("click", () => {
    window.location.href = "main.html";
  });
});
