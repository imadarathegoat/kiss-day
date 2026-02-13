let message =
  "Ammu... every kiss I send carries my love, my heartbeat, and my whole world. Today is Kiss Day, but honestly... every day feels special because of you 💕";
let i = 0;

function typeWriter() {
  if (i < message.length) {
    document.getElementById("typeText").innerHTML += message.charAt(i);
    i++;
    setTimeout(typeWriter, 40);
  }
}

typeWriter();

let score = 0;
let totalKisses = 8;

document.getElementById("startBtn").addEventListener("click", startGame);

function startGame() {
  document.getElementById("startBtn").style.display = "none";
  document.getElementById("scoreBoard").innerHTML =
    "Kisses Caught: 0 / " + totalKisses;

  for (let j = 0; j < totalKisses; j++) {
    setTimeout(createKiss, j * 1400);
  }
}

function createKiss() {
  let kiss = document.createElement("div");
  kiss.innerHTML = "💋";
  kiss.classList.add("kiss");

  document.body.appendChild(kiss);

  requestAnimationFrame(() => {
    const kissWidth = kiss.offsetWidth;
    const maxLeft = document.documentElement.clientWidth - kissWidth - 10;
    const randomLeft = Math.random() * maxLeft;
    kiss.style.left = randomLeft + "px";
  });

  kiss.addEventListener("click", catchKiss);
  kiss.addEventListener("touchstart", catchKiss);

  function catchKiss() {
    score++;
    document.getElementById("scoreBoard").innerHTML =
      "Kisses Caught: " + score + " / " + totalKisses;

    explodeHearts(kiss);
    kiss.remove();

    if (score === totalKisses) {
      document.getElementById("finalMessage").style.display = "block";
    }
  }

  setTimeout(() => {
    kiss.remove();
  }, 10000);
}

function explodeHearts(element) {
  for (let k = 0; k < 5; k++) {
    let heart = document.createElement("div");
    heart.innerHTML = "❤";
    heart.classList.add("heartExplosion");
    heart.style.left = element.style.left;
    heart.style.top = element.offsetTop + "px";
    document.body.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 1000);
  }
}
