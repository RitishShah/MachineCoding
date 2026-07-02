function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

function setCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function addItem(name, price, quantity) {
    console.log(name, price, quantity);
    const cart = getCart();
    const existingItem = cart.find(item => item.name === name);

    if(existingItem) {
        if(existingItem.price === price) existingItem.quantity += quantity;
        else return alert("Item Price should be same.")
    } else {
        cart.push({ name, price, quantity });
    }

    setCart(cart);
}

function removeItem(name) {
    const cart = getCart().filter(item => item.name !== name);
    setCart(cart);
}

function getTotalPrice() {
    const cart = getCart();
    const totalPrice = cart.reduce((acc, item) => {
        return acc += item.price * item.quantity;
    }, 0);
    return totalPrice;
}

function renderCart() {
    const cart = getCart();
    const cartList = document.getElementById("cartList");
    const total = document.getElementById("total");

    cartList.innerHTML = "";

    cart.forEach(item => {
        const button = document.createElement("button");
        button.innerText = "Remove";
        button.addEventListener("click", () => {
            deleteItem(item.name);
        });

        const li = document.createElement("li");
        li.innerText = `Name: ${item.name} - Price: ${item.price} - Quantity: ${item.quantity}`
        li.appendChild(button);

        cartList.appendChild(li);
    });
    
    total.innerText = getTotalPrice();
}

function deleteItem(name) {
    removeItem(name);
    renderCart();
}

renderCart();

document.getElementById("addItem").addEventListener("click", () => {
    const name = document.getElementById("name").value;
    const price = Number(document.getElementById("price").value);
    const quantity = Number(document.getElementById("quantity").value);

    addItem(name, price, quantity);
    renderCart();
});