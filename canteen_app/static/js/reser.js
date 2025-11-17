document.addEventListener("DOMContentLoaded", function () {

    // --------------------------
    // HAMBURGER MENU
    // --------------------------
    const hamburger = document.getElementById("hamburgerMenu");
    const sidebar = document.getElementById("sidebarMenu");

    hamburger.addEventListener("click", () => {
        sidebar.classList.toggle("active");
    });

    // --------------------------
    // TABLE SELECTION
    // --------------------------
    const tables = document.querySelectorAll(".table");
    const tableInput = document.getElementById("tableNumber");

    tables.forEach(table => {
        table.addEventListener("click", () => {
            if (table.textContent === "15") {
                alert("Table 15 cannot be booked.");
                return;
            }
            if (table.classList.contains("booked")) {
                alert("This table is already booked!");
                return;
            }
            tableInput.value = table.textContent;
        });
    });

    // --------------------------
    // BOOK NOW BUTTON
    // --------------------------
    const bookNowBtn = document.getElementById("bookNow");
    const bookingSection = document.getElementById("bookingSection");

    bookNowBtn.addEventListener("click", () => {
        bookingSection.style.display = "block";
        bookNowBtn.style.display = "none";
    });

    // --------------------------
    // FINISH BOOKING (30s)
    // --------------------------
    const finishBtn = document.getElementById("finishBooking");
    const dateInput = document.getElementById("date");
    const durationInput = document.getElementById("duration");

    finishBtn.addEventListener("click", () => {

        if (!tableInput.value || !dateInput.value || !durationInput.value) {
            alert("Fill all fields!");
            return;
        }

        const expires = Date.now() + 30000;

        let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
        bookings.push({
            table: tableInput.value,
            date: dateInput.value,
            duration: durationInput.value,
            expires: expires
        });

        localStorage.setItem("bookings", JSON.stringify(bookings));

        const chosenTable = Array.from(tables).find(t => t.textContent === tableInput.value);
        chosenTable.classList.add("booked");

        alert("Booked! Redirecting...");

        window.location.href = "/acknowledgement";
    });

    // --------------------------
    // AUTO UPDATE TABLE COLORS
    // --------------------------
    function updateTables() {
        let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
        let active = [];

        bookings.forEach(b => {
            const tableElem = Array.from(tables).find(t => t.textContent === b.table);
            if (!tableElem) return;

            if (Date.now() < b.expires) {
                tableElem.classList.add("booked");
                tableElem.classList.remove("available");
                active.push(b);
            } else {
                tableElem.classList.remove("booked");
                tableElem.classList.add("available");
            }
        });

        localStorage.setItem("bookings", JSON.stringify(active));
    }

    updateTables();
    setInterval(updateTables, 1000);
});
