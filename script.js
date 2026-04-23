document.addEventListener("DOMContentLoaded", function () {

  const totalPriceEl = document.querySelector(".total-price");

  // 🔥 UPDATE TOTAL PRICE FUNCTION
  function updateTotal() {
    let items = document.querySelectorAll(".cart-item");
    let total = 0;

    items.forEach(item => {
      let price = Number(item.querySelector(".item-price").innerText);
      let qty = Number(item.querySelector(".quantity").innerText);

      total += price * qty;
    });

    totalPriceEl.innerText = total;
  }

  // 🖱️ CLICK EVENTS (EVENT DELEGATION)
  document.addEventListener("click", function (e) {

    // ➕ INCREASE QUANTITY
    if (e.target.classList.contains("plus-btn")) {
      let item = e.target.closest(".cart-item");
      let qty = item.querySelector(".quantity");

      qty.innerText = Number(qty.innerText) + 1;

      updateTotal();
    }

    // ➖ DECREASE QUANTITY
    if (e.target.classList.contains("minus-btn")) {
      let item = e.target.closest(".cart-item");
      let qty = item.querySelector(".quantity");

      let current = Number(qty.innerText);

      if (current > 1) {
        qty.innerText = current - 1;
      }

      updateTotal();
    }

    // 🗑️ DELETE ITEM
    if (e.target.classList.contains("delete-btn")) {
      let item = e.target.closest(".cart-item");
      item.remove();

      updateTotal();
    }

    // ❤️ LIKE BUTTON TOGGLE
    if (e.target.classList.contains("like-btn")) {
      e.target.classList.toggle("liked");
    }

  });

  // 🔥 INITIAL TOTAL ON PAGE LOAD
  updateTotal();

});