
const billAmount = document.getElementById("billAmount");
const tipButtons = document.querySelectorAll(".tip-btn");
const customBtn = document.getElementById("customBtn");
const customTip = document.getElementById("customTip");
const calculateBtn = document.getElementById("calculateBtn");
const tipAmount = document.getElementById("tipAmount");
const totalAmount = document.getElementById("totalAmount");
let selectedTip = 20;



tipButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        tipButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        if (button.dataset.tip) {
            selectedTip = Number(button.dataset.tip);
            customTip.hidden = true;
        }

        if (button === customBtn) {
            customTip.hidden = false;
            customTip.focus();
        }

        calculateTip();

    });

});



customTip.addEventListener("input", function() {

    selectedTip = Number(customTip.value) || 0;

    calculateTip();

});



calculateBtn.addEventListener("click", calculateTip);


function calculateTip() {

    const bill = Number(billAmount.value);

    if (billAmount.value === "" || !Number.isFinite(bill) || bill < 0) {

        tipAmount.textContent = "$0.00";
        totalAmount.textContent = "$0.00";

        return;
    }

    if (selectedTip < 0 || selectedTip > 100) {
        tipAmount.textContent = "$0.00";
        totalAmount.textContent = "$0.00";
        return;
    }

    const tip = bill * selectedTip / 100;
    const total = bill + tip;

    tipAmount.textContent = "$" + tip.toFixed(2);
    totalAmount.textContent = "$" + total.toFixed(2);

}
