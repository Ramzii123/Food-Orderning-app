const menu = [
  { id: "pizza", name: "Pizza", emoji: "🍕", about: "Chicken tikka, capsicum, mozzarella", price: 1600 },
  { id: "burger", name: "Burger", emoji: "🍔", about: "Chicken patty, cheese, lettuce", price: 600 },
  { id: "rice", name: "Chinese Rice", emoji: "🍚", about: "Fried rice, chicken, egg, vegetables", price: 500 }
];

const order = {}; // item id -> quantity
const $ = (id) => document.getElementById(id);
const pkr = (n) => "PKR " + n.toLocaleString("en-PK");

$("menu").innerHTML = menu.map((item) => `
  <li class="item">
    <span class="emoji" aria-hidden="true">${item.emoji}</span>
    <div class="info">
      <h3>${item.name}</h3>
      <p>${item.about}</p>
      <strong>${pkr(item.price)}</strong>
    </div>
    <button class="add" data-id="${item.id}" aria-label="Add ${item.name}">+</button>
  </li>`).join("");

function renderOrder() {
  const chosen = menu.filter((item) => order[item.id]);
  $("order").hidden = chosen.length === 0;
  $("order-list").innerHTML = chosen.map((item) => `
    <li class="line">
      <span>${item.name} × ${order[item.id]}
        <button class="remove" data-id="${item.id}" aria-label="Remove one ${item.name}">remove</button>
      </span>
      <span>${pkr(item.price * order[item.id])}</span>
    </li>`).join("");
  $("total").textContent = pkr(chosen.reduce((sum, item) => sum + item.price * order[item.id], 0));
}

$("menu").addEventListener("click", (e) => {
  const button = e.target.closest(".add");
  if (!button) return;
  const id = button.dataset.id;
  order[id] = (order[id] || 0) + 1;
  $("thanks").hidden = true;
  renderOrder();
});

$("order-list").addEventListener("click", (e) => {
  const button = e.target.closest(".remove");
  if (!button) return;
  order[button.dataset.id] -= 1;
  renderOrder();
});

$("complete").addEventListener("click", () => $("pay-modal").showModal());
$("close").addEventListener("click", () => $("pay-modal").close());

$("pay-form").addEventListener("submit", (e) => {
  e.preventDefault(); // card details are not sent or saved anywhere
  const name = e.target.elements.customer.value.trim();
  $("thanks").textContent = `Thanks, ${name}! Your order is on its way!`;
  $("thanks").hidden = false;
  e.target.reset();
  $("pay-modal").close();
  Object.keys(order).forEach((id) => delete order[id]);
  renderOrder();
});
