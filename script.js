
//home page java script

document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelector(".hero .slides");
  const images = slides.querySelectorAll("img");
  let index = 0;

  function showSlide() {
    index = (index + 1) % images.length;
    slides.style.transform = `translateX(-${index * 100}%)`;
  }

  setInterval(showSlide, 3000); // change every 3s
});

//cart page  java script

function addToCart(name, price, img) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push({ name, price, img });
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(name + " added to cart!");
  }


