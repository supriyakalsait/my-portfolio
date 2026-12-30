console.log("My Portfolio JavaScript is working!");
// Select the menu button and navigation menu
const menuBtn = document.querySelector("#menu-btn");
const navMenu = document.querySelector("#nav-menu");

// Add click event to hamburger button
menuBtn.addEventListener("click", function () {

    // Toggle the open class
    navMenu.classList.toggle("open");

});