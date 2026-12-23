
document.getElementById("website").innerHTML = `

<header class="navbar">

    <div class="brand">
        <div class="logo">S</div>
        <span class="brand-name">SASA</span>
    </div>

    <nav class="nav-links">

        <a href="index.html">Home</a>

        <a href="support-us.html">Support Us</a>

        <div class="dropdown" id="donateDropdown">

            <button class="dropdown-button" id="donateButton" type="button" aria-expanded="false">
                Donate<span class="arrow">&#9662;</span>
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


<main class="about-sasa-panel">

    <h1>About SASA:</h1>

    <div class="about-sasa-content">

        <p class="sasa-explanation">
            SASA was once made by 2 nine year olds trying to make the world fair.
            Over time we have started more projects like this website to make
            less people suffer. We truly care about everyone even if they don’t
            care about us and want the world to be the best place it can be.
            Thank you for choosing SASA.
        </p>

        <div class="sasa-second-box">

            <h2>Why SASA?</h2>

            <p class="why-sasa-paragraph">
                When you buy from SASA, you make a small difference in the world,
                but it really matters. Instead of being greedy, in SASA, we want
                and try to make sure everything is fair. Thank you for choosing SASA.
            </p>

        </div>

    </div>

</main>


<footer class="footer">

    <p class="footer-message">
        Small actions can make a big difference. Join us in helping our planet.
    </p>

    <div class="footer-name">SASA</div>

    <p class="copyright">
        @2026 SASA. All rights reserved
    </p>

</footer>

`;


/* DONATE DROPDOWN */

const donateDropdown = document.getElementById("donateDropdown");
const donateButton = document.getElementById("donateButton");

donateButton.addEventListener("click", function () {

    donateDropdown.classList.toggle("open");

    const isOpen = donateDropdown.classList.contains("open");

    donateButton.setAttribute("aria-expanded", isOpen);

});


/* CLOSE DROPDOWN WHEN CLICKING OUTSIDE */

document.addEventListener("click", function (event) {

    if (!donateDropdown.contains(event.target)) {

        donateDropdown.classList.remove("open");

        donateButton.setAttribute("aria-expanded", "false");

    }

});


/* CLOSE DROPDOWN WITH ESCAPE */

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        donateDropdown.classList.remove("open");

        donateButton.setAttribute("aria-expanded", "false");

    }

});
