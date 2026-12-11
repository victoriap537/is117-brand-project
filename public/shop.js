"use strict";

(() => {
  const form = document.querySelector("#product-form");
  if (!form) return;

  const sizeError = document.querySelector("#size-error");
  const qtyInput = document.querySelector("#quantity-input");
  const qtyError = document.querySelector("#qty-error");
  const bagCount = document.querySelector("#bag-count");
  const bagStatus = document.querySelector("#bag-status");
  const bagItems = document.querySelector("#bag-items");
  const bagTotalEl = document.querySelector("#bag-total");
  const clearBag = document.querySelector("#clear-bag");

  const checkoutForm = document.querySelector("#checkout-form");
  const checkoutError = document.querySelector("#checkout-error");
  const checkoutSuccess = document.querySelector("#checkout-success");
  const orderHistoryList = document.querySelector("#order-history-list");

  const UNIT_PRICE = 28;
  const sizes = ["S", "M", "L", "XL"];
  const bag = [];
  const STORAGE_KEY = "pixis_demo_orders";

  const getSavedOrders = () => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  };

  const renderOrderHistory = () => {
    if (!orderHistoryList) return;
    const orders = getSavedOrders();
    orderHistoryList.replaceChildren();

    if (orders.length === 0) {
      const empty = document.createElement("li");
      empty.textContent = "No demo orders placed yet.";
      orderHistoryList.append(empty);
      return;
    }

    orders.forEach((order) => {
      const li = document.createElement("li");
      li.textContent = `Ref: ${order.id} · Total: $${order.total}.00 · ${order.summary} (${order.customer})`;
      orderHistoryList.append(li);
    });
  };

  const renderBag = () => {
    bagCount.textContent = String(bag.length);
    clearBag.disabled = bag.length === 0;
    bagItems.replaceChildren();

    sizes.forEach((size) => {
      const quantity = bag.filter((item) => item === size).length;
      if (!quantity) return;
      const item = document.createElement("li");
      item.textContent = `White T-shirt · Size ${size} · Quantity ${quantity} ($${quantity * UNIT_PRICE})`;
      bagItems.append(item);
    });

    const total = bag.length * UNIT_PRICE;
    if (bagTotalEl) {
      bagTotalEl.textContent = `Total: $${total}.00 USD`;
    }
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const selected = form.querySelector('input[name="size"]:checked');
    const qty = qtyInput ? Number(qtyInput.value) : 1;

    if (!selected || !sizes.includes(selected.value)) {
      sizeError.hidden = false;
      form.querySelectorAll('input[name="size"]').forEach((input) => {
        input.setAttribute("aria-invalid", "true");
      });
      form.querySelector('input[name="size"]').focus();
      return;
    }

    if (!Number.isInteger(qty) || qty < 1 || qty > 20) {
      if (qtyError) qtyError.hidden = false;
      qtyInput?.focus();
      return;
    }

    sizeError.hidden = true;
    if (qtyError) qtyError.hidden = true;

    for (let i = 0; i < qty; i += 1) {
      bag.push(selected.value);
    }

    renderBag();
    const itemWord = bag.length === 1 ? "item" : "items";
    bagStatus.textContent = `Added ${qty} white T-shirt(s) in size ${selected.value}. Your demo bag has ${bag.length} ${itemWord}.`;
  });

  form.addEventListener("change", () => {
    sizeError.hidden = true;
    if (qtyError) qtyError.hidden = true;
    form.querySelectorAll('input[name="size"]').forEach((input) => {
      input.removeAttribute("aria-invalid");
    });
  });

  clearBag.addEventListener("click", () => {
    bag.length = 0;
    renderBag();
    bagStatus.textContent =
      "Your demo bag is empty. Choose a size to try it again.";
    form.querySelector('input[name="size"]:checked')?.focus();
  });

  if (checkoutForm) {
    checkoutForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const nameInput = document.querySelector("#demo-name");
      const emailInput = document.querySelector("#demo-email");
      const name = nameInput ? nameInput.value.trim() : "";
      const email = emailInput ? emailInput.value.trim() : "";

      if (bag.length === 0) {
        checkoutError.textContent =
          "Add at least one T-shirt to your bag before placing a demo order.";
        checkoutError.hidden = false;
        return;
      }

      if (!name || !email.includes("@")) {
        checkoutError.textContent =
          "Enter a demo name and valid email format (e.g., Maya Lin / maya@example.edu).";
        checkoutError.hidden = false;
        return;
      }

      checkoutError.hidden = true;
      const total = bag.length * UNIT_PRICE;
      const orderId = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;
      const summary = sizes
        .map((s) => {
          const count = bag.filter((item) => item === s).length;
          return count ? `${count}x ${s}` : null;
        })
        .filter(Boolean)
        .join(", ");

      const newOrder = {
        id: orderId,
        total,
        summary,
        customer: `${name} (${email})`
      };

      const orders = getSavedOrders();
      orders.unshift(newOrder);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));

      checkoutSuccess.textContent = `Demo order confirmed! Reference: ${orderId} · Total: $${total}.00 USD. Reload the page to verify persistence in Order History.`;
      checkoutSuccess.hidden = false;

      bag.length = 0;
      renderBag();
      renderOrderHistory();
      checkoutForm.reset();
    });
  }

  renderBag();
  renderOrderHistory();
})();
