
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


    <!-- HOMEPAGE -->
    <main class="main-panel" id="home">

        <h1>Protect Nature. Protect Our Future.</h1>

        <div class="main-content">

            <div class="text-area">

                <p class="description">
                    We are 100% dedicated to making nature and life
                    possible to live in. We want everyone to not kill
                    animals and let them live where we are. We want
                    everything to stay how its supposed to be.
                    Please be kind to animals and nature and think
                    about this next time before you kill an animal.
                    The world treats us delicately and we should do
                    the same to it. Thank you.
                </p>

                <a href="support-us.html" class="support-button">
                    Support Us
                </a>

            </div>

            <img
                src="images/koala.jpg"
                alt="Koala sitting in a tree"
                class="koala-image"
            >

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
