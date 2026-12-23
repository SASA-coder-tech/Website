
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


    <!-- SUPPORT US PAGE -->
    <main class="support-panel">

        <h1>You can support us in many ways</h1>

        <div class="support-layout">

            <div class="support-options">

                <button class="support-option volunteer">
                    Volunteer
                </button>

                <button class="support-option donate-food">
                    Donate Food
                </button>

                <button class="support-option adopt">
                    Adopt
                </button>

                <button class="support-option buy">
                    Buy
                    <small>
                        (Buy items to help our organization)
                    </small>
                </button>

            </div>

            <img
                src="images/support-garden.jpg"
                alt="Garden with plants"
                class="support-garden-image"
            >

            <a
                href="shop.html"
                class="support-option shop"
            >
                Shop from SASA
            </a>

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

        donateButton.setAttribute("aria-expanded", "false");

    }

});


/* CLOSE DROPDOWN WITH ESCAPE KEY */

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        dropdown.classList.remove("open");

        donateButton.setAttribute("aria-expanded", "false");

    }

});
