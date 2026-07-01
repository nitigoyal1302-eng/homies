const adviceText = document.getElementById("adviceText");
const buttons = document.querySelectorAll(".btn.small");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chatWindow = document.getElementById("chatWindow");
const typingIndicator = document.getElementById("typingIndicator");
const suggestionButtons = document.querySelectorAll(".suggestion-btn");
const progressText = document.getElementById("progressText");
const challengeChecks = document.querySelectorAll(".challenge-list input[type='checkbox']");
const quizForm = document.getElementById("quizForm");
const quizResult = document.getElementById("quizResult");
const revealItems = document.querySelectorAll(".reveal, .card, .guide-box, .navbar, .hero, .section-shell");
const hero = document.querySelector(".hero");
const heroVisual = document.querySelector(".hero-visual");
const mascot = document.querySelector(".robot-mascot");
const sparkleLayer = document.getElementById("sparkleLayer");
const cursorGlow = document.getElementById("cursorGlow");

const randomBetween = (min, max) => Math.random() * (max - min) + min;

const createSparkle = (type = "star", x, y) => {
  if (!sparkleLayer) return;

  const sparkle = document.createElement("span");
  sparkle.className = `sparkle ${type === "heart" ? "sparkle-heart" : type === "dot" ? "sparkle-dot" : type === "particle" ? "sparkle-particle" : "sparkle-star"}`;
  sparkle.style.left = `${x}%`;
  sparkle.style.top = `${y}%`;
  sparkle.style.setProperty("--duration", `${randomBetween(2.2, 5.2)}s`);
  sparkle.style.setProperty("--delay", `${randomBetween(0, 2.2)}s`);

  if (type === "heart") {
    sparkle.textContent = "♡";
  }

  sparkleLayer.appendChild(sparkle);
  setTimeout(() => sparkle.remove(), 9000);
};

for (let i = 0; i < 26; i += 1) {
  const type = i % 6 === 0 ? "heart" : i % 4 === 0 ? "dot" : i % 5 === 0 ? "particle" : "star";
  createSparkle(type, randomBetween(2, 98), randomBetween(4, 96));
}

setInterval(() => {
  createSparkle("star", randomBetween(4, 96), randomBetween(6, 94));
  createSparkle("dot", randomBetween(4, 96), randomBetween(6, 94));
}, 1800);

setInterval(() => {
  if (!sparkleLayer) return;

  const shoot = document.createElement("div");
  shoot.className = "shooting-star";
  shoot.style.left = `${randomBetween(-10, 10)}%`;
  shoot.style.top = `${randomBetween(6, 28)}%`;
  shoot.style.setProperty("--duration", "1.6s");
  sparkleLayer.appendChild(shoot);
  setTimeout(() => shoot.remove(), 1800);
}, 15000);

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealItems.forEach((item) => {
  if (!item.classList.contains("reveal")) {
    item.classList.add("reveal");
  }
  observer.observe(item);
});

const messages = {
  intro: "Try this: 'Hi, I’m new here. Do you know any good spots around campus?'",
  group: "A great first step is joining a club, study group, or activity. Shared interests make conversations easier.",
  shy: "If you feel shy, start with one small action: smile, wave, or say hello. Confidence grows with practice."
};

const replies = [
  "That makes sense. One small step is enough to begin.",
  "You do not need to be perfect to be likable. A genuine hello goes a long way.",
  "Try joining one group, club, or class discussion this week. Tiny steps build confidence.",
  "You are not alone in feeling shy. Many people feel the same way at first."
];

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    if (adviceText) {
      adviceText.textContent = messages[button.dataset.topic];
    }
  });
});

suggestionButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const list = button.nextElementSibling;
    if (!list || !list.classList.contains("suggestions-list")) return;

    list.classList.toggle("show");
    button.textContent = list.classList.contains("show")
      ? "Hide suggestions ✨"
      : "Show suggestions ✨";
  });
});

if (challengeChecks.length && progressText) {
  const updateProgress = () => {
    const completed = Array.from(challengeChecks).filter((checkbox) => checkbox.checked).length;
    progressText.textContent = `${completed} / ${challengeChecks.length} Completed`;
  };

  challengeChecks.forEach((checkbox) => {
    checkbox.addEventListener("change", updateProgress);
  });

  updateProgress();
}

if (quizForm && quizResult) {
  const resultAdvice = {
    "Introvert Explorer": {
      title: "Introvert Explorer",
      message: "You seem to enjoy thoughtful, calm connections. You likely make friends best when the setting feels relaxed and genuine.",
      advice: "Try starting with one small, low-pressure conversation. A short chat in class or during a club activity can grow into a real friendship."
    },
    "Friendly Listener": {
      title: "Friendly Listener",
      message: "You naturally make people feel seen and understood. Your strength is warmth, empathy, and being a steady presence.",
      advice: "Keep using your listening skills, and add one small step like asking someone to join you for lunch or a study session."
    },
    "Social Butterfly": {
      title: "Social Butterfly",
      message: "You bring energy and excitement to social spaces. You likely connect easily when there is movement and conversation.",
      advice: "Use your confidence to invite one person into your circle each day. A simple ‘Want to sit together?’ can make a big impact."
    },
    "Calm Observer": {
      title: "Calm Observer",
      message: "You notice a lot and prefer to take things in before jumping in. Your calm energy can be deeply comforting to others.",
      advice: "Start with small acts of openness, like greeting someone first or sharing a simple opinion in class. That will help your confidence grow."
    }
  };

  quizForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const values = [
      quizForm.q1.value,
      quizForm.q2.value,
      quizForm.q3.value,
      quizForm.q4.value,
      quizForm.q5.value,
      quizForm.q6.value,
      quizForm.q7.value,
      quizForm.q8.value,
      quizForm.q9.value,
      quizForm.q10.value
    ];

    const counts = { a: 0, b: 0, c: 0, d: 0 };
    values.forEach((value) => {
      if (value) counts[value] += 1;
    });

    let resultKey = "Calm Observer";
    const top = Object.entries(counts).sort((x, y) => y[1] - x[1])[0][0];

    if (top === "a") resultKey = "Social Butterfly";
    else if (top === "b") resultKey = "Friendly Listener";
    else if (top === "c") resultKey = "Introvert Explorer";
    else resultKey = "Calm Observer";

    const result = resultAdvice[resultKey];
    quizResult.hidden = false;
    quizResult.innerHTML = `
      <h3>${result.title}</h3>
      <p>${result.message}</p>
      <p><strong>Advice:</strong> ${result.advice}</p>
    `;
    quizResult.scrollIntoView({ behavior: "smooth", block: "center" });
  });
}

if (chatForm && chatInput && chatWindow && typingIndicator) {
  chatForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const message = chatInput.value.trim();
    if (!message) return;

    const userMessage = document.createElement("div");
    userMessage.className = "message user";
    userMessage.innerHTML = `<span>${message}</span>`;
    chatWindow.appendChild(userMessage);

    chatInput.value = "";
    typingIndicator.style.display = "flex";
    chatWindow.scrollTop = chatWindow.scrollHeight;

    setTimeout(() => {
      typingIndicator.style.display = "none";

      const botMessage = document.createElement("div");
      botMessage.className = "message bot";
      const randomReply = replies[Math.floor(Math.random() * replies.length)];
      botMessage.innerHTML = `<span>${randomReply}</span>`;
      chatWindow.appendChild(botMessage);
      chatWindow.scrollTop = chatWindow.scrollHeight;
    }, 1200);
  });
}

if (hero && heroVisual && mascot) {
  hero.addEventListener("mousemove", (event) => {
    const rect = hero.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    heroVisual.style.transform = `translate(${x * 10}px, ${y * 10}px)`;
    mascot.style.transform = `translate(${x * 6}px, ${y * 6}px)`;
  });

  hero.addEventListener("mouseleave", () => {
    heroVisual.style.transform = "translate(0, 0)";
    mascot.style.transform = "translate(0, 0)";
  });
}

if (cursorGlow) {
  document.addEventListener("pointermove", (event) => {
    cursorGlow.style.opacity = "1";
    cursorGlow.style.left = `${event.clientX}px`;
    cursorGlow.style.top = `${event.clientY}px`;
  });

  document.addEventListener("pointerleave", () => {
    cursorGlow.style.opacity = "0";
  });
}

const rippleTargets = document.querySelectorAll(".btn, .card, .guide-box, .nav-links a, .logo, .chat-input-row button, .suggestion-btn");

rippleTargets.forEach((target) => {
  target.addEventListener("click", (event) => {
    const rect = target.getBoundingClientRect();
    const ripple = document.createElement("span");
    ripple.className = "ripple";
    ripple.style.left = `${event.clientX - rect.left}px`;
    ripple.style.top = `${event.clientY - rect.top}px`;
    ripple.style.width = `${Math.max(target.clientWidth, target.clientHeight) * 0.75}px`;
    ripple.style.height = ripple.style.width;
    target.appendChild(ripple);

    setTimeout(() => ripple.remove(), 600);
  });
});
