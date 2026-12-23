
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
                    Donate <span class="arrow">&#9662;</span>
                </button>

                <div class="dropdown-menu">
                    <a href="donate.html">Donate</a>
                    <a href="about-donations.html">
                        About Donations
                    </a>
                </div>
            </div>

            <a href="about-sasa.html">About SASA</a>
            <a href="contact-us.html" aria-current="page">
                Contact Us
            </a>
        </nav>
    </header>

    <!-- CONTACT US -->
    <main class="main-panel contact-panel">
        <h1>Contact Us:</h1>

        <div class="contact-layout">

            <section class="contact-card">
                <h2>Get in Touch</h2>

                <p>
                    Have a question or something you'd like to tell us?
                    Send SASA a message using the form.
                </p>
            </section>

            <form class="contact-form" id="contactForm">

                <label for="email">Email Address</label>

                <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Enter your email address"
                    autocomplete="email"
                    required
                >

                <label for="message">Message</label>

                <textarea
                    id="message"
                    name="message"
                    placeholder="Write your message here..."
                    required
                ></textarea>

                <button class="contact-send" type="submit">
                    Send
                </button>

                <p
                    class="contact-status"
                    id="contactStatus"
                    role="status"
                    aria-live="polite"
                ></p>

            </form>
        </div>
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

/* CLOSE DROPDOWN WHEN CLICKING OUTSIDE */

document.addEventListener("click", function (event) {
    if (!dropdown.contains(event.target)) {
        dropdown.classList.remove("open");

        donateButton.setAttribute(
            "aria-expanded",
            "false"
        );
    }
});

/* CLOSE DROPDOWN WITH ESCAPE KEY */

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        dropdown.classList.remove("open");

        donateButton.setAttribute(
            "aria-expanded",
            "false"
        );
    }
});

/* CONTACT FORM */

const contactForm = document.getElementById("contactForm");
const contactStatus = document.getElementById("contactStatus");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
    }

    contactStatus.textContent =
        "The form is ready, but message sending has not been connected yet.";
});
