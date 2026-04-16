const matchBtn = document.getElementById("matchBtn");
const matchSection = document.getElementById("matchSection");
const chatSection = document.getElementById("chatSection");

const matchName = document.getElementById("matchName");
const matchAge = document.getElementById("matchAge");
const matchGender = document.getElementById("matchGender");
const matchInterests = document.getElementById("matchInterests");

const sendBtn = document.getElementById("sendBtn");
const messageInput = document.getElementById("messageInput");
const chatBox = document.getElementById("chatBox");

const continueBtn = document.getElementById("continueBtn");
const disconnectBtn = document.getElementById("disconnectBtn");

const fakeMatches = [
  {
    username: "shadowpoet99",
    age: 21,
    gender: "Woman",
    interests: "poetry, music, deep talks"
  },
  {
    username: "midnightcoder",
    age: 22,
    gender: "Man",
    interests: "coding, films, coffee"
  },
  {
    username: "cloudwalker",
    age: 20,
    gender: "Non-binary",
    interests: "art, books, indie music"
  },
  {
    username: "silentcomet",
    age: 23,
    gender: "Prefer not to say",
    interests: "gaming, philosophy, anime"
  }
];

matchBtn.addEventListener("click", function () {
  const username = document.getElementById("username").value.trim();
  const age = document.getElementById("age").value.trim();
  const gender = document.getElementById("gender").value;
  const interests = document.getElementById("interests").value.trim();

  if (username === "" || age === "" || gender === "" || interests === "") {
    alert("Please fill all fields first.");
    return;
  }

  const randomIndex = Math.floor(Math.random() * fakeMatches.length);
  const selectedMatch = fakeMatches[randomIndex];

  matchName.textContent = selectedMatch.username;
  matchAge.textContent = selectedMatch.age;
  matchGender.textContent = selectedMatch.gender;
  matchInterests.textContent = selectedMatch.interests;

  matchSection.classList.remove("hidden");
  chatSection.classList.remove("hidden");

  chatBox.innerHTML = `
    <div class="message other">Hey ${username}, I liked your vibe already.</div>
    <div class="message other">Your interests sound interesting. What kind of music do you like?</div>
  `;
});

sendBtn.addEventListener("click", function () {
  const message = messageInput.value.trim();

  if (message === "") {
    return;
  }

  const userMessage = document.createElement("div");
  userMessage.classList.add("message", "self");
  userMessage.textContent = message;
  chatBox.appendChild(userMessage);

  messageInput.value = "";

  chatBox.scrollTop = chatBox.scrollHeight;

  setTimeout(function () {
    const replies = [
      "That sounds interesting.",
      "Wait, tell me more.",
      "I did not expect that answer.",
      "You seem fun to talk to.",
      "That’s actually a great interest.",
      "Now I’m curious about you."
    ];

    const randomReply = replies[Math.floor(Math.random() * replies.length)];

    const botReply = document.createElement("div");
    botReply.classList.add("message", "other");
    botReply.textContent = randomReply;
    chatBox.appendChild(botReply);

    chatBox.scrollTop = chatBox.scrollHeight;
  }, 700);
});

continueBtn.addEventListener("click", function () {
  alert("Both users chose to continue. In the real app, this is where identity reveal options would appear.");
});

disconnectBtn.addEventListener("click", function () {
  alert("Chat disconnected. Messages will be deleted in the real app.");

  matchSection.classList.add("hidden");
  chatSection.classList.add("hidden");

  document.getElementById("username").value = "";
  document.getElementById("age").value = "";
  document.getElementById("gender").value = "";
  document.getElementById("interests").value = "";
  messageInput.value = "";

  chatBox.innerHTML = `<div class="message other">Hey, nice to meet you anonymously.</div>`;
});