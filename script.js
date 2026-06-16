function openSurprise() {
  document.getElementById("surprise").classList.remove("hidden");
  typeMessage();
}

function typeMessage() {
  let text = "Soma ☀️ you are the most beautiful person in my world. I hope your birthday is full of happiness, love, and sunshine ☀️❤️";
  let i = 0;

  function typing() {
    if (i < text.length) {
      document.getElementById("typing").innerHTML += text.charAt(i);
      i++;
      setTimeout(typing, 40);
    }
  }

  typing();
}

function finalMessage() {
  document.getElementById("final").classList.remove("hidden");
}

/* floating hearts */
setInterval(() => {
  let heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "☀️";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 20 + 10 + "px";

  document.querySelector(".hearts").appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 5000);
}, 300);