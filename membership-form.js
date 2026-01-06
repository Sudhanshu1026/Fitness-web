// -------- PLAN → PRICE MAP --------
const planPrices = {
    "1/MONTH": 1500,
    "3/MONTH": 4200,
    "6/MONTH": 7800,
    "8/MONTH": 10000,
    "12/MONTH": 13500,
    "16/MONTH": 17000,
    "LIFE TIME": 25000
};

const selectedPlan = document.getElementById("selectedPlan");
const selectedClass = document.getElementById("selectedClass");
const selectedPrice = document.getElementById("selectedPrice");


// Load selected plan / class
window.addEventListener("load", () => {
    const storedPlan = localStorage.getItem("selectedPlan");
    const storedClass = localStorage.getItem("selectedClass");

    if (storedPlan) {
        const planKey = Object.keys(planPrices).find(key =>
            storedPlan.includes(key)
        );
        if (planKey) {
            selectedPlan.value = planKey;
            selectedPrice.value = "₹ " + planPrices[planKey];
        }
    }

    if (storedClass) {
        selectedClass.value = storedClass;
    }
});

selectedPlan.addEventListener("change", () => {
    const planKey = selectedPlan.value;

    if (planPrices[planKey]) {
        selectedPrice.value = "₹ " + planPrices[planKey];
    } else {
        selectedPrice.value = "";
    }
});

// Payment verification
const txn = document.getElementById('txnId');
const proof = document.getElementById('paymentProof');
const submitBtn = document.getElementById('submitBtn');

function checkPayment() {
    if (txn.value.trim() !== "" && proof.files.length > 0) {
        submitBtn.classList.remove('disabled');
    } else {
        submitBtn.classList.add('disabled');
    }
}

txn.addEventListener('input', checkPayment);
proof.addEventListener('change', checkPayment);

// WhatsApp submit
submitBtn.addEventListener("click", () => {
    const userName = document.getElementById("name").value;

    if (!userName.trim()) {
        alert("Please enter your name");
        return;
    }

    if (!selectedPlan.value || !selectedClass.value) {
        alert("Please select membership plan and class");
        return;
    }

    const msg = `Hello FitHub,

New Membership Registration ✅

Name: ${userName}
Plan: ${selectedPlan.options[selectedPlan.selectedIndex].text}
Class / Shift: ${selectedClass.value}
Amount Paid: ${selectedPrice.value}
Transaction ID: ${txn.value}

Please find the payment screenshot attached.`;

    window.open(
        `https://wa.me/919508314532?text=${encodeURIComponent(msg)}`,
        "_blank"
    );
});
