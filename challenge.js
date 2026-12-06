const challenges = {

  "Creative": [
    "Draw something that represents your mood today.",
    "Create a short poem about your favourite memory.",
    "Design your dream room on paper.",
    "Take a creative photo of an ordinary object.",
    "Create a handmade bookmark."
  ],

  "Self-Care": [
    "Write down three things you are grateful for.",
    "Take a 10-minute break without using your phone.",
    "Drink enough water and take care of yourself today.",
    "Write a positive message to yourself.",
    "Spend 15 minutes doing something you enjoy."
  ],

  "Adventure": [
    "Explore a new place around your campus.",
    "Try something new that you have never done before.",
    "Take five interesting photos of your surroundings.",
    "Walk along a different route today.",
    "Discover a new food or drink."
  ],

  "Social": [
    "Give someone a sincere compliment.",
    "Call or message a friend you have not contacted recently.",
    "Help someone with a small task.",
    "Start a friendly conversation with someone.",
    "Spend quality time with your friends or family."
  ]

};

const categoryArt = {
  "Creative": "🎨",
  "Self-Care": "🌿",
  "Adventure": "🦋",
  "Social": "💌"
};

const motivations = [
  "You can do it! Believe in yourself. 💗",
  "Don't worry about being perfect, just try! 🌷",
  "Every small effort counts. Keep going! ⭐",
  "Challenge yourself and discover your potential! 🦋",
  "You are capable of more than you think. 💜",
  "Enjoy the journey, not just the result! 🌈",
  "Don't give up. You are doing great! 🌸",
  "Be brave enough to try something new! ✨",
  "Your effort today is your progress tomorrow! 🌻",
  "Take your time. There's no need to rush. 🧸",
  "Make today a little more meaningful! 💕",
  "Every challenge is a chance to grow! 🌱",
  "Trust yourself and give it your best! ⭐",
  "You don't need to be perfect to make a difference! 💗",
  "Keep going! Your best is always worth celebrating! 🎀"
];

let selectedCategory = "";
let selectedQuestion = "";

let completed = JSON.parse(
  localStorage.getItem("vibeCompleted") || "[]"
);

let previousMotivation = -1;

function showChallenge(category) {

  selectedCategory = category;

  const list = challenges[category];

  selectedQuestion =
    list[Math.floor(Math.random() * list.length)];

  document.getElementById("categoryTitle").innerText =
    category + " Challenge";

  document.getElementById("categoryArt").innerText =
    categoryArt[category];

  document.getElementById("question").innerText =
    selectedQuestion;

  showMotivation();

  document.getElementById("challengeBox").style.display =
    "block";

  document.getElementById("status").style.display =
    "none";

  document.getElementById("evidence").value = "";
  document.getElementById("reflection").value = "";

  document.getElementById("preview").style.display =
    "none";

  document.getElementById("challengeBox")
    .scrollIntoView({behavior:"smooth"});

}

function showMotivation() {

  let index;

  do {
    index = Math.floor(Math.random() * motivations.length);
  } while (
    index === previousMotivation &&
    motivations.length > 1
  );

  previousMotivation = index;

  document.getElementById("motivationText").innerText =
    "“" + motivations[index] + "”";

}

// IMAGE PREVIEW

document.getElementById("evidence")
.addEventListener("change", function() {

  const file = this.files[0];

  if (!file) return;

  if (!file.type.startsWith("image/")) {
    alert("Please select an image file.");
    this.value = "";
    return;
  }

  if (file.size > 5 * 1024 * 1024) {
    alert("Please choose an image smaller than 5MB.");
    this.value = "";
    return;
  }

  const reader = new FileReader();

  reader.onload = function(event) {
    const preview = document.getElementById("preview");

    preview.src = event.target.result;
    preview.style.display = "block";
  };

  reader.readAsDataURL(file);

});

// SUBMIT PROOF

function submitProof() {

  const file =
    document.getElementById("evidence").files[0];

  const reflection =
    document.getElementById("reflection").value.trim();

  if (!selectedCategory) {
    alert("Please select a challenge first!");
    return;
  }

  if (!file && !reflection) {
    alert("Please upload a picture or write about your experience.");
    return;
  }

  const record = {
    category: selectedCategory,
    question: selectedQuestion,
    reflection: reflection,
    evidenceName: file ? file.name : "",
    date: new Date().toLocaleDateString()
  };

  completed.push(record);

  localStorage.setItem(
    "vibeCompleted",
    JSON.stringify(completed)
  );

  document.getElementById("status").style.display =
    "block";

  document.getElementById("status").innerText =
    "🎉 Amazing! You completed your challenge!";

  displayRecords();

}

// DISPLAY RECORDS

function displayRecords() {

  const list = document.getElementById("recordList");

  document.getElementById("total").innerText =
    completed.length + " challenges completed";

  const percentage = Math.min(
    (completed.length / 10) * 100, 100
  );

  document.getElementById("progressFill").style.width =
    percentage + "%";

  document.getElementById("progressText").innerText =
    completed.length >= 10
    ? "🌟 Amazing! You are a VibeCheck superstar!"
    : "Keep going! Complete " +
      (10 - completed.length) +
      " more to reach your first 10 challenges! 💗";

  list.innerHTML = "";

  if (completed.length === 0) {
    list.innerHTML = `
      <div class="empty-state">
        <span>🐰</span>
        Your completed challenges will appear here!
      </div>`;
    return;
  }

  [...completed].reverse().forEach(item => {

    const div = document.createElement("div");
    div.className = "record-item";

    const title = document.createElement("strong");
    title.textContent =
      "🌸 " + item.category + " - Completed";

    const question = document.createElement("p");
    question.textContent = item.question;

    div.append(title, question);

    if (item.evidenceName) {
      const evidence = document.createElement("p");
      evidence.textContent = "📸 Image evidence: " + item.evidenceName;
      div.appendChild(evidence);
    }

    if (item.reflection) {
      const reflection = document.createElement("p");
      reflection.textContent = "💬 " + item.reflection;
      div.appendChild(reflection);
    }

    const date = document.createElement("small");
    date.textContent = "📅 " + item.date;

    div.appendChild(date);

    list.appendChild(div);

  });

}

displayRecords();
