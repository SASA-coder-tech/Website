
document.getElementById("website").innerHTML = `

    <!-- NAVIGATION -->
    <header class="navbar">

        <div class="brand">
            <div class="logo">S</div>
            <span class="brand-name">SASA</span>
        </div>

        <nav class="nav-links">

            <a href="index.html">Home</a>
            <a href="support-us.html">Support Us</a>

            <div class="dropdown" id="donateDropdown">

                <button
                    class="dropdown-button"
                    id="donateButton"
                    type="button"
                    aria-expanded="false"
                >
                    Donate
                    <span class="arrow">&#9662;</span>
                </button>

                <div class="dropdown-menu">
                    <a href="donate.html">Donate</a>
                    <a href="about-donations.html">About Donations</a>
                </div>

            </div>

            <a href="about-sasa.html">About SASA</a>
            <a href="contact-us.html">Contact Us</a>

        </nav>

    </header>


    <!-- DONATE PAGE -->
    <main class="donate-panel">

        <h1 class="donate-heading">
            Want to donate, donate here:
        </h1>

        <div class="about-donations-area">

            <h2>Why donate here?</h2>

            <a href="about-donations.html" class="about-donations-button">
                About Donations
            </a>

        </div>


        <!-- DONATION AMOUNT -->
        <div class="amount-area">

            <label for="donationAmount">
                Amount of cash
            </label>

            <input
                type="number"
                id="donationAmount"
                min="1"
                step="1"
                placeholder="Amount"
            >

        </div>


        <!-- DONATE BUTTON -->
        <button
            type="button"
            class="donate-submit"
            id="submitDonation"
        >
            Donate
        </button>


        <!-- PAYMENT METHODS -->
        <div class="payment-area">

            <h2>Paying Method:</h2>

            <button class="payment-choice" type="button" data-method="Apple Pay" aria-pressed="false">
                <img src="images/apple-pay.png" alt="Apple Pay">
            </button>

            <button class="payment-choice" type="button" data-method="Google Pay" aria-pressed="false">
                <img src="images/google-pay.png" alt="Google Pay">
            </button>

            <button class="payment-choice" type="button" data-method="PayPal" aria-pressed="false">
                <img src="images/paypal.png" alt="PayPal">
            </button>

            <button class="payment-choice" type="button" data-method="Venmo" aria-pressed="false">
                <img src="images/venmo.png" alt="Venmo">
            </button>

            <button class="payment-choice" type="button" data-method="Cash App" aria-pressed="false">
                <img src="images/cash-app.png" alt="Cash App">
            </button>

        </div>

        <p class="donation-message" id="donationMessage" aria-live="polite"></p>

    </main>


    <!-- FOOTER -->
    <footer class="footer">

        <p class="footer-message">
            Small actions can make a big difference.
            Join us in helping our planet.
        </p>

        <div class="footer-name">SASA</div>

        <p class="copyright">
            @2026 SASA. All rights reserved
        </p>

    </footer>

`;


/* DONATE DROPDOWN */

const dropdown = document.getElementById("donateDropdown");
const donateButton = document.getElementById("donateButton");

donateButton.addEventListener("click", function (event) {

    event.stopPropagation();
    dropdown.classList.toggle("open");

    donateButton.setAttribute(
        "aria-expanded",
        dropdown.classList.contains("open")
    );

});

document.addEventListener("click", function (event) {

    if (!dropdown.contains(event.target)) {
        dropdown.classList.remove("open");
        donateButton.setAttribute("aria-expanded", "false");
    }

});

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        dropdown.classList.remove("open");
        donateButton.setAttribute("aria-expanded", "false");
    }

});


/* SELECT PAYMENT METHOD */

let selectedPaymentMethod = "";

const paymentChoices = document.querySelectorAll(".payment-choice");

paymentChoices.forEach(function (choice) {

    choice.addEventListener("click", function () {

        paymentChoices.forEach(function (otherChoice) {
            otherChoice.classList.remove("selected");
            otherChoice.setAttribute("aria-pressed", "false");
        });

        choice.classList.add("selected");
        choice.setAttribute("aria-pressed", "true");

        selectedPaymentMethod = choice.dataset.method;

        document.getElementById("donationMessage").textContent =
            selectedPaymentMethod + " selected.";

    });

});


/* DONATE BUTTON */

document.getElementById("submitDonation").addEventListener("click", function () {

    const amountInput = document.getElementById("donationAmount");
    const amount = Number(amountInput.value);
    const message = document.getElementById("donationMessage");

    if (!amountInput.value || !Number.isFinite(amount) || amount <= 0) {
        message.textContent = "Please enter a valid donation amount.";
        return;
    }

    if (!selectedPaymentMethod) {
        message.textContent = "Please select a payment method first.";
        return;
    }

    message.textContent =
        "You selected $" + amount.toFixed(2) +
        " using " + selectedPaymentMethod +
        ". Secure payment checkout has not been connected yet.";

});
