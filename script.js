function checkPassword() {
  const input = document.getElementById("password").value;
  const correctPassword = "8625"; 

  if (input === correctPassword) {
    window.location.href = "love.html";
  } else {
    document.getElementById("error").innerText = "Wrong password 😤";
  }
}

function quizAnswer(answer) {
  const result = document.getElementById("quizResult");

  if (answer === "right") {
    result.innerText = "Correct 😌 obviously";
  } else {
    result.innerText = "LMAO wrong. Try again.";
  }
}

function quiz2(answer) {
  const result = document.getElementById("quizResult");
  const link = document.getElementById("valentineLink");

  if (answer === "right") {
    result.innerText = "Correct 😌 okay... now..";
    link.style.display = "block";
  } else {
    result.innerText = "Wrong 😤 try again.";
    link.style.display = "none";
  }
}

function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";

  const hearts = ["💗", "💕", "💖", "💞"];
  heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];

  // random horizontal position
  heart.style.left = Math.random() * 100 + "vw";

  // vertical animation only
  heart.style.animationDuration = 5 + Math.random() * 4 + "s";
  heart.style.fontSize = 16 + Math.random() * 20 + "px";

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 9000);
}

setInterval(createHeart, 700);

function sayYes() {
  document.getElementById("answer").innerText =
    "YAY 😭💗 I knew it! Officially my Valentine forever.";
  document.getElementById("backLink").style.display = "block";
}

function moveNo() {
  const btn = document.getElementById("noBtn");
  const x = Math.random() * 500 - 500;
  const y = Math.random() * 500 - 500;

  btn.style.transform = `translate(${x}px, ${y}px)`;
}
function goToValentine() {
  window.location.href = "valentine.html";
}