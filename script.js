// ---------------------- Dish List ----------------------
const dishes = [
    {name: "Idly", type: "Veg", price: 40},
    {name: "Dosa", type: "Veg", price: 50},
    {name: "Chapathi", type: "Veg", price: 40},
    {name: "Poosi Curry", type: "Veg", price: 60},
    {name: "Veg Biryani", type: "Veg", price: 100},
    {name: "Paneer Butter Masala", type: "Veg", price: 150},
    {name: "Chicken Biryani", type: "Non-Veg", price: 100},
    {name: "Mutton Curry", type: "Non-Veg", price: 250},
    {name: "Fish Fry", type: "Non-Veg", price: 180},
    {name: "Butter Chicken", type: "Non-Veg", price: 220},
    {name: "Egg Curry", type: "Non-Veg", price: 150}
];

const DELIVERY_CHARGE = 10;

// ---------------------- Load Dishes ----------------------
function loadDishes() {
    const dishList = document.getElementById("dishList");
    if (!dishList) return;

    dishList.innerHTML = "";

    dishes.forEach((dish, index) => {
        const div = document.createElement("div");
        div.className = "dish";
        div.innerHTML = `
            <h3>${dish.name}</h3>
            <p>Type: ${dish.type}</p>
            <p>Price: ₹${dish.price}</p>
            <button onclick="addToCart(${index})">Add to Cart</button>
        `;
        dishList.appendChild(div);
    });
}

// ---------------------- Add to Cart ----------------------
function addToCart(index){
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(dishes[index]);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`${dishes[index].name} added to cart!`);
    displayCart();
}

// ---------------------- Display Cart ----------------------
function displayCart(){
    const cartContainer = document.getElementById("cartList");
    if(!cartContainer) return;

    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    cartContainer.innerHTML = "";

    if(cart.length === 0){
        cartContainer.innerHTML = "<p>Cart is empty</p>";
        return;
    }

    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;
        const div = document.createElement("div");
        div.className = "cart-item";
        div.innerHTML = `
            <h4>${item.name}</h4>
            <p>Type: ${item.type}</p>
            <p>Price: ₹${item.price}</p>
            <button onclick="removeFromCart(${index})">Remove</button>
        `;
        cartContainer.appendChild(div);
    });

    total += DELIVERY_CHARGE;

    const totalDiv = document.createElement("div");
    totalDiv.className = "cart-total";
    totalDiv.innerHTML = `
        <p>Delivery Charge: ₹${DELIVERY_CHARGE}</p>
        <h3>Total: ₹${total}</h3>
    `;
    cartContainer.appendChild(totalDiv);
}

// ---------------------- Remove from Cart ----------------------
function removeFromCart(index){
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}

// ---------------------- Initialize ----------------------
document.addEventListener("DOMContentLoaded", () => {
    loadDishes();
    displayCart();
});


