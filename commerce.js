const newsletterForm = document.querySelector(".newsletter-form");

newsletterForm.addEventListener("submit", function(event) {
    event.preventDefault();

    alert("Thank you for subscribing!");

    newsletterForm.requestFullscreen();
});








const cartCount = document.getElementById("cart-count");
const addButtons = document.querySelectorAll(".add-cart-btn");

let count = localStorage.getItem("cartCount") || 0;

cartCount.textContent = count;

addButtons.forEach(button => {
    button.addEventListener("click", () => {
        count++
        cartCount.textContent = count;

        localStorage.setItem("cartCount", count);
    });
});









const clearCart = document.getElementById("clear-cart");

clearCart.addEventListener("click", () => {
    count = 0;
    cartCount.textContent = count;
    localStorage.setItem("cartCount", count);
});