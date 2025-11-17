const allItems = [...document.querySelectorAll('.menu-item')];
const orderBtn = document.getElementById('orderBtn');
const confirmBg = document.getElementById('confirmBg');
const confirmItems = document.getElementById('confirmItems');
const totalPriceEl = document.getElementById('totalPrice');
let selectedItems = [];

// Close all open option boxes
function closeAllOptionBoxes() {
  document.querySelectorAll('.option-box').forEach(b => b.remove());
}

// Handle click on menu items
allItems.forEach(item => {
  item.addEventListener('click', e => {
    e.stopPropagation();
    const requires = item.dataset.requires === 'true';
    if (requires) showOptionBox(item);
    else toggleSelectSimple(item);
  });
});

// Simple toggle
function toggleSelectSimple(item) {
  item.classList.toggle('selected');
  updateOrderBtn();
}

// Show Veg/Non-Veg popup
function showOptionBox(item) {
  closeAllOptionBoxes();
  const box = document.createElement('div');
  box.className = 'option-box';
  box.style.top = item.offsetTop + item.offsetHeight + 'px';
  box.style.left = item.offsetLeft + 'px';
  box.innerHTML = `
    <div><b>Choose Veg or Non-Veg</b></div>
    <div>
      <button class="option-veg">Veg</button> 
      <button class="option-nonveg">Non-Veg</button>
    </div>
    <div><button class="option-cancel">Cancel</button></div>
  `;
  document.body.appendChild(box);

  // Veg and Non-Veg options mapping
  const vegItems = {
    "Rice and curry": ["Emadatse", "Kewa Datse"],
    "Fried rice": ["Emadatse", "Kewa Datse"],
    "Momo": ["Veg"],
    "Koka": ["Veg"],
    "Chowmein": ["Veg"]
  };

  const nonVegItems = {
    "Rice and curry": ["Pork Curry", "Beef Curry", "Chicken Curry"],
    "Fried rice": ["Pork Curry", "Beef Curry", "Chicken Curry"],
    "Momo": ["Pork", "Chicken"],
    "Koka": ["Pork", "Chicken"],
    "Chowmein": ["Pork", "Chicken"]
  };

  // Veg selection
  box.querySelector('.option-veg').addEventListener('click', () => {
    showSubOptions(item, box, vegItems[item.dataset.item], "Veg");
  });

  // Non-Veg selection
  box.querySelector('.option-nonveg').addEventListener('click', () => {
    showSubOptions(item, box, nonVegItems[item.dataset.item], "Non-Veg");
  });

  // Cancel button
  box.querySelector('.option-cancel').addEventListener('click', () => {
    item.classList.remove('selected');
    const chosen = item.querySelector('.chosen');
    if (chosen) chosen.style.display = 'none';
    box.remove();
    updateOrderBtn();
  });
}

// Show sub-options list
function showSubOptions(item, box, options, type) {
  if (!options) {
    setChoice(item, type);
    box.remove();
    return;
  }
  const sub = document.createElement('div');
  sub.className = 'sub-option';
  sub.innerHTML = options.map(opt => `<button>${opt}</button>`).join('');
  box.appendChild(sub);

  sub.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
      setChoice(item, `${type} (${btn.textContent})`);
      box.remove();
    });
  });
}

// Set the chosen item
function setChoice(item, text) {
  item.classList.add('selected');
  const chosenEl = item.querySelector('.chosen');
  chosenEl.style.display = 'block';
  chosenEl.textContent = text;
  updateOrderBtn();
}

// Update order button
function updateOrderBtn() {
  const sel = allItems.filter(i => i.classList.contains('selected'));
  orderBtn.disabled = sel.length === 0;
}

// Show modal
orderBtn.addEventListener('click', () => {
  const selected = allItems.filter(i => i.classList.contains('selected'));
  let total = 0;
  confirmItems.innerHTML = '';
  selectedItems = [];

  selected.forEach(i => {
    const name = i.dataset.item;
    const price = Number(i.dataset.price);
    const opt = i.querySelector('.chosen');
    confirmItems.innerHTML += `<div><span>${name}${opt && opt.style.display !== 'none' ? ' (' + opt.textContent + ')' : ''}</span><span>Nu. ${price}</span></div>`;
    selectedItems.push({ name, price, option: opt?.textContent || null });
    total += price;
  });
  totalPriceEl.textContent = `Total: Nu. ${total}`;
  confirmBg.style.display = 'flex';
});

// Cancel modal
function cancelOrder() { confirmBg.style.display = 'none'; }

// Place order
function placeOrder() {
  localStorage.setItem('canteen_order', JSON.stringify({ items: selectedItems, time: Date.now() }));
  confirmBg.style.display = 'none';
window.location.href = "/mack/";

}

document.body.addEventListener('click', closeAllOptionBoxes);
