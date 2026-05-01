
// JavaScript for mobile menu functionality

const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");
const closeBtn = document.getElementById("closeBtn");

// Event listeners for opening and closing the mobile menu

hamburger.addEventListener("click", () => {
  mobileMenu.style.right = "0";
});


// Close the mobile menu when the close button is clicked

closeBtn.addEventListener("click", () => {
  mobileMenu.style.right = "-100%";
});


// Close the mobile menu when a link inside the menu is clicked

function closeSidebar() {
  mobileMenu.style.right = "-100%";
}

//Dynamic year update in footer

document.getElementById("year").textContent = new Date().getFullYear();