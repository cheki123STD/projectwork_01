const orderList = document.getElementById("orderList");
const timerEl = document.getElementById("timer");

// ✅ Get saved order
const savedOrder = JSON.parse(localStorage.getItem("canteen_order"));

// ✅ If no order
if (!savedOrder || savedOrder.items.length === 0) {
  orderList.innerHTML = "<div>No active orders.</div>";
} else {
  let markup = "";
  savedOrder.items.forEach((item, index) => {
    markup += `
      <div class="cancel-item">
        <span>${item.name}${item.option ? " (" + item.option + ")" : ""} - Nu. ${item.price}</span>
        <button class="cancel-btn" onclick="removeItem(${index})">Cancel</button>
      </div>
    `;
  });
  orderList.innerHTML = markup;
}

// ✅ Remove item
function removeItem(index) {
  savedOrder.items.splice(index, 1);
  localStorage.setItem("canteen_order", JSON.stringify(savedOrder));
  location.reload();
}

// ✅ Countdown Timer (30 minutes)
let endTime = savedOrder ? savedOrder.time + 30 * 60 * 1000 : 0;

function updateTimer() {
  if (!endTime) return;

  let now = Date.now();
  let remaining = endTime - now;

  if (remaining <= 0) {
    timerEl.textContent = "⛔ Cancellation period expired!";
    document.querySelectorAll(".cancel-btn").forEach(btn => btn.disabled = true);
    return;
  }

  let minutes = Math.floor(remaining / 60000);
  let seconds = Math.floor((remaining % 60000) / 1000);

  timerEl.textContent =
    `Time left to cancel: ${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

setInterval(updateTimer, 1000);
