//const { cacheSignal } = require("react");



let TAX_RATE = 0.06;

window.addEventListener("DOMContentLoaded", function () {

    let params = new URLSearchParams(window.location.search);
    let paytype = "";
    if (params.has("paytype")) {
        paytype = params.get("paytype");
    }
    let tip = 0;
    let tipType = "";
    if (params.has("tip")) {
        tip = params.get("tip");
    }
    if (params.has("tipType")) {
        tipType = params.get("tipType");
    }
    let tipNum = Number(tip);

    let itemsBody = document.getElementById("receiptItems");
    let subtotalEl = document.getElementById("receiptSubtotal");
    let taxEl = document.getElementById("receiptTax");
    let totalEl = document.getElementById("receiptTotal");
    let dateEl = document.getElementById("receiptDate");
    let customerEl = document.getElementById("receiptCustomer");

    if (dateEl) {
        dateEl.textContent = "Date: " + new Date().toLocaleString();
    }

    let currentUser = localStorage.getItem("currentUser");
    let isManager = localStorage.getItem("isManager");
    if (customerEl) {
        if (currentUser) {
            customerEl.textContent = "Account: " + currentUser;
        } else if (isManager === "yes") {
            customerEl.textContent = "Account: Manager";
        }
    }

    let savedCart = localStorage.getItem("pizzaCart");
    let cart = savedCart ? JSON.parse(savedCart) : [];

    if (!Array.isArray(cart) || cart.length === 0) {
        itemsBody.innerHTML = '<tr><td colspan="4">No items found for this receipt.</td></tr>';
        return;
    }

    let subtotal = 0;

    cart.forEach(item => {
        let qty = Math.max(1, parseInt(item.quantity, 10) || 1);
        let price = parseFloat(item.price) || 0;
        let lineTotal = price * qty;
        subtotal += lineTotal;

        let row = document.createElement("tr");

        let nameCell = document.createElement("td");
        nameCell.textContent = item.name;

        let qtyCell = document.createElement("td");
        qtyCell.textContent = qty;

        let priceCell = document.createElement("td");
        priceCell.textContent = "$" + price.toFixed(2);

        let lineCell = document.createElement("td");
        lineCell.textContent = "$" + lineTotal.toFixed(2);

        row.appendChild(nameCell);
        row.appendChild(qtyCell);
        row.appendChild(priceCell);
        row.appendChild(lineCell);
        itemsBody.appendChild(row);
    });
    let tax = subtotal * TAX_RATE;
    let total = subtotal + tax;

    if (paytype != "cash") {


        let tipel = document.getElementById("tip-section")
        if (tipType == "custom") {
            total = total + tipNum;
            tipel.textContent = "Tip: $" + tipNum.toFixed(2)

        } else {
            let tmp = subtotal * (tipNum / 100);
            total = total + tmp;
            tipel.textContent = "Tip: $" + tmp.toFixed(2)
        }
    }
    subtotalEl.textContent = subtotal.toFixed(2);
    taxEl.textContent = tax.toFixed(2);
    if (paytype == "cash") {
        let otherInfoel = document.getElementById("otherInfo");
        otherInfoel.textContent = "Please pay on pickup"
    }
    totalEl.textContent = total.toFixed(2);


});