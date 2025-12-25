let cart = [];
let total = 0;

function addToCart(item, price) {
    cart.push({ item, price });
    total += price;
    displayCart();
}

function displayCart() {
    let cartList = document.getElementById("cart");
    cartList.innerHTML = "";

    cart.forEach(c => {
        let li = document.createElement("li");
        li.textContent = `${c.item} - ₹${c.price}`;
        cartList.appendChild(li);
    });

    document.getElementById("total").innerText = `Total: ₹${total}`;
}

function placeOrder() {
    if (cart.length === 0) {
        alert("Cart is empty!");
        return;
    }

    alert("Order placed successfully!");
    cart = [];
    total = 0;
    displayCart();
}
