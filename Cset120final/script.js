let managerEmail = "pizzarequest@pizza.com";
let managerPassword = "PizzaRequest123";

let savedCart = localStorage.getItem("pizzaCart");
let cart = savedCart ? JSON.parse(savedCart) : [];

let savedUsers = localStorage.getItem("users");
let users = [];
if (savedUsers !== null) {
    users = JSON.parse(savedUsers);
}

window.onload = function () {
    loadSavedMenu();

    let isManager = localStorage.getItem("isManager");
    if (isManager === "yes") {
        showManagerButtons();
    }

    addEditButtons();
    setupMenuButtons();
    setupCartButtons();   
    renderCart();
};

function signup() {
    let emailInput = document.getElementById("signupemail");
    let passwordInput = document.getElementById("signuppassword");

    let email = emailInput.value.trim().toLowerCase();
    let password = passwordInput.value;

    if (email === "" || password === "") {
        alert("Make sure to fill out both email and password.");
        return;
    }

    for (let i = 0; i < users.length; i++) {
        if (users[i].email === email) {
            alert("That email is already signed up. Try logging in.");
            return;
        }
    }

    let newUser = {
        email: email,
        password: password
    };
    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));

    alert("Account created! Please log in.");
    window.location.href = "login.html";
}

function login() {
    let emailInput = document.getElementById("loginemail");
    let passwordInput = document.getElementById("loginpassword");

    let email = emailInput.value.trim().toLowerCase();
    let password = passwordInput.value;

    if (email === "" || password === "") {
        alert("Make sure to fill out both email and password.");
        return;
    }

    let foundUser = false;
    for (let i = 0; i < users.length; i++) {
        if (users[i].email === email && users[i].password === password) {
            foundUser = true;
            break;
        }
    }

    if (foundUser === true) {
        localStorage.setItem("isManager", "no");
        localStorage.setItem("currentUser", email);
        window.location.href = "menu.html";
    } else {
        alert("Email or Password is incorrect.");
    }
}

function managerLogin() {
    let email = document.getElementById("managerEmail").value.trim().toLowerCase();
    let password = document.getElementById("managerPassword").value;

    if (email === managerEmail && password === managerPassword) {
        localStorage.setItem("isManager", "yes");
        localStorage.removeItem("currentUser");
        window.location.href = "menu.html";
    } else {
        alert("Email or password are incorrect");
    }
}

function showManagerButtons() {
    let addPizza = document.getElementById("addPizza");
    let addDrinks = document.getElementById("addDrinks");
    let addSides = document.getElementById("addSides");
    let addTreats = document.getElementById("addTreats");

    let remove = document.querySelectorAll(".remove");
    if (remove[0]) {
        for (let i = 0; i < remove.length; i++) {
            remove[i].style.display = "block";
        }
    }

    if (addPizza) {
        addPizza.style.display = "inline-block";
    }
    if (addDrinks) {
        addDrinks.style.display = "inline-block";
    }
    if (addSides) {
        addSides.style.display = "inline-block";
    }
    if (addTreats) {
        addTreats.style.display = "inline-block";
    }
}

function setupMenuButtons() {
    let addPizza = document.getElementById("addPizza");
    let addDrinks = document.getElementById("addDrinks");
    let addSides = document.getElementById("addSides");
    let addTreats = document.getElementById("addTreats");

    let pizzaDiv = document.querySelector(".pizzaItems");
    let drinksDiv = document.querySelector(".drinkItems");
    let sidesDiv = document.querySelector(".sideItems");
    let treatsDiv = document.querySelector(".treatItems");

    if (addPizza && pizzaDiv) {
        addPizza.onclick = function () {
            addItemToSection(pizzaDiv);
        };
    }

    if (addDrinks && drinksDiv) {
        addDrinks.onclick = function () {
            addItemToSection(drinksDiv);
        };
    }

    if (addSides && sidesDiv) {
        addSides.onclick = function () {
            addItemToSection(sidesDiv);
        };
    }

    if (addTreats && treatsDiv) {
        addTreats.onclick = function () {
            addItemToSection(treatsDiv);
        };
    }
}

function addItemToSection(sectionDiv) {
    let name = prompt("Name of Item?");
    if (!name) return;

    let price = prompt('Price of Item? (make sure to start with "$")');
    if (!price) return;

    let imgurl = prompt("Enter a url for the image of the item you are adding");

    let newItem = document.createElement("div");
    newItem.innerHTML =
        '<img src="' + imgurl + '">' +
        '<p class="itemName">' + name + '</p>' +
        '<p class="itemPrice">' + price + '</p>' +
        '<button class="cartButton">Add to Cart</button>' +
        '<button class="remove" onclick="removeItemFromMenu(this)">Remove From Menu</button>';

    let removeBtn = newItem.querySelector(".remove");
    if (localStorage.getItem("isManager") === "yes") {
        removeBtn.style.display = "block";
    } else {
        removeBtn.style.display = "none";
    }

    sectionDiv.appendChild(newItem);
    newItem.querySelector(".cartButton").addEventListener("click", function () {
        addItemToCart(this);
    });

    addEditButtons();
    saveMenu();
}

function saveMenu() {
    let menuData = {
        pizza: document.getElementById("pizzaSection").innerHTML,
        drinks: document.getElementById("drinkSection").innerHTML,
        sides: document.getElementById("sideSection").innerHTML,
        treats: document.getElementById("treatSection").innerHTML
    };
    localStorage.setItem("savedMenu", JSON.stringify(menuData));
}

function loadSavedMenu() {
    let saved = localStorage.getItem("savedMenu");
    if (saved) {
        let menuData = JSON.parse(saved);
        if (document.getElementById("pizzaSection")) {
            document.getElementById("pizzaSection").innerHTML = menuData.pizza;
        }
        if (document.getElementById("drinkSection")) {
            document.getElementById("drinkSection").innerHTML = menuData.drinks;
        }
        if (document.getElementById("sideSection")) {
            document.getElementById("sideSection").innerHTML = menuData.sides;
        }
        if (document.getElementById("treatSection")) {
            document.getElementById("treatSection").innerHTML = menuData.treats;
        }
    }
}

function removeItemFromMenu(button) {
    button.parentElement.remove();
    saveMenu();
}

function removeItemFromCart(button) {
    button.parentElement.remove()
    updateCartTotal();
}

let cartItems = document.getElementById("cartItems");
let totalDisplay = document.getElementById("cartTotal");

function saveCart() {
    localStorage.setItem("pizzaCart", JSON.stringify(cart));
}

function addItemToCart(button) {
    let item = button.parentElement;
    let name = item.querySelector(".itemName").textContent.trim();
    let price = parseFloat(
        item.querySelector(".itemPrice").textContent.replace("$", "")
    );

    let existingItem = cart.find(entry => entry.name === name);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    saveCart();
    renderCart();
}

function removeItemFromCart(name) {
    cart = cart.filter(entry => entry.name !== name);
    saveCart();
    renderCart();
}

function renderCart() {
    if (!cartItems || !totalDisplay) return;

    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach(entry => {
        let qty = parseInt(entry.quantity, 10);
        if (isNaN(qty) || qty < 1) {
            qty = 1;
            entry.quantity = 1;
        }

        total += entry.price * qty;

        let cartRow = document.createElement("div");
        cartRow.classList.add("cart-row");
        cartRow.dataset.name = entry.name;
        cartRow.dataset.price = entry.price;

        let nameSpan = document.createElement("span");
        nameSpan.className = "cartItem";
        nameSpan.textContent = entry.name;

        let priceSpan = document.createElement("span");
        priceSpan.className = "cartPrice";
        priceSpan.textContent = "$" + entry.price.toFixed(2);

        let quantityInput = document.createElement("input");
        quantityInput.type = "number";
        quantityInput.className = "quantity";
        quantityInput.min = "1";
        quantityInput.value = qty;
        quantityInput.addEventListener("change", function () {
            let updatedQty = parseInt(this.value, 10);
            if (isNaN(updatedQty) || updatedQty < 1) {
                updatedQty = 1;
                this.value = 1;
            }
            entry.quantity = updatedQty;
            saveCart();
            renderCart();
        });

        let removeImg = document.createElement("img");
        removeImg.src = "icon-471759.png";
        removeImg.alt = "Remove item";
        removeImg.className = "remove-button";
        removeImg.addEventListener("click", function () {
            removeItemFromCart(entry.name);
        });

        cartRow.appendChild(nameSpan);
        cartRow.appendChild(priceSpan);
        cartRow.appendChild(quantityInput);
        cartRow.appendChild(removeImg);
        cartItems.appendChild(cartRow);
    });

    totalDisplay.textContent = total.toFixed(2);
}

function setupCartButtons() {
    document.querySelectorAll(".cartButton").forEach(button => {
        button.addEventListener("click", function () {
            addItemToCart(this);
        });
    });
}

function addEditButtons() {
    let isManager = localStorage.getItem("isManager") === "yes";

    document.querySelectorAll(".remove").forEach(function (removeButton) {
        let item = removeButton.parentElement;
        let editButton = item.querySelector(".edit");

        if (!editButton) {
            editButton = document.createElement("button");
            editButton.className = "edit";
            editButton.textContent = "Edit";
            editButton.setAttribute("onclick", "editItem(this)");
            item.appendChild(editButton);
        }

        editButton.style.display = isManager ? "block" : "none";
        removeButton.style.display = isManager ? "block" : "none";
    });
}

function editItem(button) {
    let item = button.parentElement;
    let name = item.querySelector(".itemName");
    let price = item.querySelector(".itemPrice");
    let image = item.querySelector("img");
    let oldName = name.textContent;
    let newName = prompt("Name:", name.textContent);
    let newPrice = prompt("Price:", price.textContent);
    let newImage = prompt("Image URL:", image.getAttribute("src"));

    if (newName) name.textContent = newName;
    if (newImage) image.setAttribute("src", newImage);
    if (newPrice) {
        let number = parseFloat(newPrice.replace("$", ""));
        if (!isNaN(number)) price.textContent = "$" + number.toFixed(2);
    }

    saveMenu();
    let inCart = cart.find(entry => entry.name === oldName);
    if (inCart) {
        inCart.name = name.textContent;
        inCart.price = parseFloat(price.textContent.replace("$", ""));
        saveCart();
        renderCart();
    }
}