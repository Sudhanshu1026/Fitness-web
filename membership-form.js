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


// Load selected plan / class
window.addEventListener("load", () => {
    const planText = localStorage.getItem("selectedPlan");
    const classText = localStorage.getItem("selectedClass");

    if (planText) {
        selectedPlan.value = planText;

        // Extract plan key (1/MONTH, 3/MONTH etc.)
        const planKey = Object.keys(planPrices).find(key =>
            planText.includes(key)
        );

        if (planKey) {
            selectedPrice.value = "₹ " + planPrices[planKey];
        }
    }

    if (classText) {
        selectedClass.value = classText;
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
submitBtn.addEventListener('click', () => {
    const userName = document.getElementById("name").value;

    if (!userName.trim()) {
        alert("Please enter your name");
        return;
    }

    const msg = `Hello FitHub,

New Membership Registration ✅

Name: ${userName}
Plan: ${selectedPlan.value}
Class / Shift: ${selectedClass.value}
Amount Paid: ${selectedPrice.value}
Transaction ID: ${txn.value}

Please find the payment screenshot attached.`;

    window.open(
        `https://wa.me/919508314532?text=${encodeURIComponent(msg)}`,
        "_blank"
    );
});
