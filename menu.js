// ✅ Select all menu items
const allItems = [...document.querySelectorAll('.menu-item')];
const orderBtn = document.getElementById('orderBtn');
const confirmBg = document.getElementById('confirmBg');
const confirmItems = document.getElementById('confirmItems');
const totalPriceEl = document.getElementById('totalPrice');

// ✅ For storing selected items
let selectedItems = [];

// ✅ Helper: close any open option boxes
function closeAllOptionBoxes() {
  document.querySelectorAll('.option-box').forEach(b => b.remove());
}

// ✅ Main item click logic (your original)
allItems.forEach(item => {
  item.addEventListener('click', e => {
    e.stopPropagation();

    const requires = item.dataset.requires === 'true';
    const existing = item.nextElementSibling && item.nextElementSibling.classList.contains('option-box')
      ? item.nextElementSibling
      : null;

    if (existing) {
      existing.remove();
      return;
    }

    closeAllOptionBoxes();

    if (requires) {
      const box = document.createElement('div');
      box.className = 'option-box';

      box.innerHTML = `
        <div style="font-weight:700;margin-bottom:8px">Choose Veg or Non-Veg</div>
        <div>
          <button class="option-veg">Veg</button>
          <button class="option-nonveg">Non-Veg</button>
        </div>
        <div style="margin-top:8px">
          <button class="option-cancel">Cancel</button>
        </div>
      `;

      box.addEventListener('click', ev => ev.stopPropagation());

      box.querySelector('.option-veg').addEventListener('click', ev => {
        ev.stopPropagation();
        setChoice(item, 'Veg');
        box.remove();
      });

      box.querySelector('.option-nonveg').addEventListener('click', ev => {
        ev.stopPropagation();
        if (box.querySelector('.sub-option')) return;

        const sub = document.createElement('div');
        sub.className = 'sub-option';
        sub.innerHTML = `<button>Pork</button><button>Beef</button><button>Chicken</button>`;
        sub.addEventListener('click', ev2 => ev2.stopPropagation());

        sub.querySelectorAll('button').forEach(btn => {
          btn.addEventListener('click', ev => {
            ev.stopPropagation();
            setChoice(item, 'Non-Veg (' + btn.textContent.trim() + ')');
            box.remove();
          });
        });

        box.appendChild(sub);
      });

      box.querySelector('.option-cancel').addEventListener('click', ev => {
        ev.stopPropagation();
        item.classList.remove('selected');
        const chosenEl = item.querySelector('.chosen');
        if (chosenEl) chosenEl.style.display = 'none';
        box.remove();
        updateOrderBtn();
      });

      item.insertAdjacentElement('afterend', box);
    } else {
      toggleSelectSimple(item);
    }
  });
});

// ✅ Simple select/deselect
function toggleSelectSimple(item) {
  const chosenEl = item.querySelector('.chosen');
  if (item.classList.contains('selected')) {
    item.classList.remove('selected');
    if (chosenEl) chosenEl.style.display = 'none';
  } else {
    item.classList.add('selected');
  }
  updateOrderBtn();
}

function setChoice(item, text) {
  item.classList.add('selected');
  const chosenEl = item.querySelector('.chosen');
  chosenEl.style.display = 'block';
  chosenEl.textContent = text;
  updateOrderBtn();
}

function updateOrderBtn() {
  const sel = allItems.filter(i => i.classList.contains('selected'));
  orderBtn.disabled = sel.length === 0;
}

// ✅ Confirm Order show popup
orderBtn.addEventListener('click', () => {
  const selected = allItems.filter(i => i.classList.contains('selected'));
  let total = 0;
  confirmItems.innerHTML = '';
  selectedItems = [];

  selected.forEach(i => {
    const name = i.dataset.item;
    const price = Number(i.dataset.price);
    const opt = i.querySelector('.chosen');

    confirmItems.innerHTML += `
      <div>
        <span>${name}${opt && opt.style.display !== 'none' ? ' (' + opt.textContent + ')' : ''}</span>
        <span>Nu. ${price}</span>
      </div>
    `;

    selectedItems.push({
      name,
      price,
      option: opt && opt.style.display !== 'none' ? opt.textContent : null
    });

    total += price;
  });

  totalPriceEl.textContent = `Total: Nu. ${total}`;
  confirmBg.style.display = 'flex';
});

// ✅ Cancel popup
function cancelOrder() {
  confirmBg.style.display = 'none';
}

// ✅ FINAL: Place order and save to LOCAL STORAGE (NO ALERT)
function placeOrder() {
  const orderData = {
    items: selectedItems,
    time: Date.now()
  };

  localStorage.setItem("canteen_order", JSON.stringify(orderData));

  confirmBg.style.display = "none";


  window.location.href = "mack.html";
}

document.body.addEventListener('click', closeAllOptionBoxes);
