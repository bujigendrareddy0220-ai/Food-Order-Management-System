// SCROLL BUTTON
window.onscroll = () => {
    if (window.scrollY > 60) {
        document.querySelector('#scroll-top').classList.add('active');
    } else {
        document.querySelector('#scroll-top').classList.remove('active');
    }
};


// LOADER
function loader(){
    document.querySelector('.loader-container').classList.add('fade-out');
}

// ================= CART SYSTEM =================

// Load cart from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Add item
function addToCart(name, price) {
    cart.push({ name, price });
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}

// Remove item
function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}

// Display cart
function displayCart() {
    let cartItems = document.getElementById("cart-items");
    let total = document.getElementById("total");

    if (!cartItems || !total) return; // safety check

    cartItems.innerHTML = "";
    let totalPrice = 0;

    cart.forEach((item, index) => {
        totalPrice += item.price;

        cartItems.innerHTML += `
            <div>
                ${item.name} - ₹${item.price}
                <button onclick="removeFromCart(${index})">Remove</button>
            </div>
        `;
    });

    total.innerText = totalPrice;
}

// Clear cart (optional)
function clearCart() {
    cart = [];
    localStorage.removeItem("cart");
    displayCart();
}

// ================= ON PAGE LOAD =================

window.addEventListener("load", function () {
    fadeOut();      // keeps your loader animation
    displayCart();  // loads cart
});

function fadeOut(){
    setInterval(loader, 3000);
}

// your existing code above (scroll, cart, etc.)

// ================= SIGNUP =================
let signupForm = document.getElementById("signupForm");

if(signupForm){
  signupForm.addEventListener("submit", function(e){
    e.preventDefault();

    let email = document.getElementById("signupEmail").value;
    let password = document.getElementById("signupPassword").value;

    localStorage.setItem("userEmail", email);
    localStorage.setItem("userPassword", password);

    alert("Signup successful!");
    window.location.href = "login.html";
  });
}

// ================= LOGIN =================
let loginForm = document.getElementById("loginForm");

if(loginForm){
  loginForm.addEventListener("submit", function(e){
    e.preventDefault();

    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    let storedEmail = localStorage.getItem("userEmail");
    let storedPassword = localStorage.getItem("userPassword");

    if(email === storedEmail && password === storedPassword){
      alert("Login successful!");
      window.location.href = "index.html";
    } else {
      alert("Invalid credentials!");
    }
  });
}
let menu = document.querySelector('#menu-bar');
let navbar = document.querySelector('.navbar');

menu.onclick = () => {
    menu.classList.toggle('fa-times');
    navbar.classList.toggle('active');
};
const params = new URLSearchParams(window.location.search);

const item = params.get("item");
const price = params.get("price");

if(document.getElementById("foodItem")){

    document.getElementById("foodItem").innerText = item;
}

if(document.getElementById("foodPrice")){

    document.getElementById("foodPrice").innerText = price;
}
// ============ WEBSITE RATING ============

function rateWebsite(rating){

    let stars =
        document.querySelectorAll(
            ".stars-container span"
        );

    stars.forEach((star,index) => {

        if(index < rating){

            star.classList.add("active");
        }
        else{
            star.classList.remove("active");
        }

    });

    let message =
        document.getElementById(
            "rating-message"
        );

    message.innerText =
        "Thanks for rating us " +
        rating +
        " star(s)!";

}

function addToCart(name, price){

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({
        name:name,
        price:price
    });

    localStorage.setItem("cart", JSON.stringify(cart));

    alert(name + " added to cart");
}

function validateForm(){

    let name = document.getElementById("name").value.trim();

    let mobile = document.getElementById("mobile").value.trim();

    let email = document.getElementById("email").value.trim();

    let address = document.getElementById("address").value.trim();

    if(name === ""){

        alert("Please enter your full name");

        return;
    }

    if(mobile === ""){

        alert("Please enter your mobile number");

        return;
    }

    if(email === ""){

        alert("Please enter your email address");

        return;
    }

    if(address === ""){

        alert("Please enter your delivery address");

        return;
    }

    alert("Order Placed Successfully!");

    window.location.href = "review.html";
}

// SHOW SIGNUP

function showSignup(){

    document.getElementById(
        "loginForm"
    ).style.display = "none";

    document.getElementById(
        "signupForm"
    ).style.display = "block";
}

// SHOW LOGIN

function showLogin(){

    document.getElementById(
        "signupForm"
    ).style.display = "none";

    document.getElementById(
        "loginForm"
    ).style.display = "block";
}

// SIGNUP

document.getElementById("signupForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    let email =
    document.getElementById(
        "signupEmail"
    ).value;

    let password =
    document.getElementById(
        "signupPassword"
    ).value;

    if(email === "" || password === ""){

        alert("Please fill all fields");

        return;
    }

    localStorage.setItem(
        "userEmail",
        email
    );

    localStorage.setItem(
        "userPassword",
        password
    );

    alert("Signup Successful!");

    showLogin();

});

// LOGIN

document.getElementById("loginForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    let email =
    document.getElementById(
        "loginEmail"
    ).value;

    let password =
    document.getElementById(
        "loginPassword"
    ).value;

    let storedEmail =
    localStorage.getItem(
        "userEmail"
    );

    let storedPassword =
    localStorage.getItem(
        "userPassword"
    );

    if(email === storedEmail &&
       password === storedPassword){

        alert("Login Successful!");

        window.location.href =
        "index.html";
    }
    else{

        alert(
            "Invalid Email or Password"
        );
    }

});