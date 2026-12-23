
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


<main class="about-donations-panel">

    <h1>About Donations:</h1>

    <div class="about-donations-content">

        <p class="donation-explanation">
            When you donate to us, 75% of that money goes to people and animals
            who really need it. 20% goes to schools, other education facilities,
            and disabled people. The final 5% goes to us so we can make more
            products and save more animals/people. Thank you for visiting SASA.
        </p>

        <div class="donation-second-box">

            <h2>Why Donate?</h2>

            <p class="why-donate-paragraph">
                When you donate from our site, the money goes to many places to
                help many people, not just a few. You also can donate really
                easily in our website without making an account. Thank you
                for choosing SASA.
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
