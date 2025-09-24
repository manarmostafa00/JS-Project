// Product page
document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".product-card").forEach(card => {
        card.querySelector(".add-to-cart").addEventListener("click", () => {
            const name = card.querySelector(".card-title").textContent.trim();
            const priceText = card.querySelector(".price").textContent.trim().replace("$", "");
            const price = parseFloat(priceText);
            const img = card.querySelector("img").getAttribute("src");
            let cart = JSON.parse(localStorage.getItem("cart")) || [];
            const existing = cart.find(item => item.name === name);
            if (existing) {
                existing.quantity += 1;
            } else {
                cart.push({ name, price, image: img, quantity: 1 });
            }
            localStorage.setItem("cart", JSON.stringify(cart));
            alert(`${name} added to cart`);
        });
    });
});

// cart page

document.addEventListener("DOMContentLoaded", function () {
            const body = document.getElementById("cart-body");
            const grandCell = document.getElementById("grand-total");

            function renderCart() {
                const cart = JSON.parse(localStorage.getItem("cart")) || [];
                body.innerHTML = "";
                let grandTotal = 0;

                cart.forEach((item, index) => {
                    const row = document.createElement("tr");
                    const total = item.price * item.quantity;
                    grandTotal += total;

                    row.innerHTML = `
        <td>${item.name}</td>
        <td>$${item.price.toFixed(2)}</td>
        <td>${item.quantity}</td>
        <td>$${total.toFixed(2)}</td>
        <td><button class="btn btn-danger btn-sm remove" data-index="${index}">X</button></td>
      `;
                    body.appendChild(row);
                });

                grandCell.textContent = `$${grandTotal.toFixed(2)}`;

                // زر الحذف
                document.querySelectorAll(".remove").forEach(btn => {
                    btn.addEventListener("click", function () {
                        const idx = this.dataset.index;
                        let cart = JSON.parse(localStorage.getItem("cart")) || [];
                        cart.splice(idx, 1);
                        localStorage.setItem("cart", JSON.stringify(cart));
                        renderCart();
                    });
                });
            }

            renderCart();
        });

// contact
document.addEventListener("DOMContentLoaded", function () {
        const form = document.querySelector(".contact-form");
        const nameInp = document.getElementById("name");
        const emailInp = document.getElementById("email");
        const msgInp = document.getElementById("message"); 

        form.addEventListener("submit", function (e) {
            e.preventDefault(); 
            let validd = true;
            form.querySelectorAll(".error").forEach(el => el.remove());

            if (nameInp.value.trim().length < 3) {
                showError(nameInp, "Name must be at least 3 characters");
                validd = false;
            }
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(emailInp.value.trim())) {
                showError(emailInp, "Please enter a valid email");
                validd = false;
            }
            if (msgInp.value.trim().length < 10) {
                showError(msgInp, "Message must be at least 10 characters");
                validd = false;
            }
            if (validd) {
                alert("Message sent successfully!");
                form.reset();
            }
        });
        function showError(input, message) {
            const err = document.createElement("div");
            err.className = "error";
            err.style.color = "red";
            err.style.fontSize = "0.9rem";
            err.style.marginTop = "4px";
            err.textContent = message;
            input.insertAdjacentElement("afterend", err);
        }
    });