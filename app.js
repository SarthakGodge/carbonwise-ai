const carKm = document.getElementById("carKm");
const busKm = document.getElementById("busKm");
const electricity = document.getElementById("electricity");
const meatMeals = document.getElementById("meatMeals");
const wasteBags = document.getElementById("wasteBags");

const calculateBtn = document.getElementById("calculateBtn");
const totalEmission = document.getElementById("totalEmission");
const rating = document.getElementById("rating");
const progressFill = document.getElementById("progressFill");
const levelText = document.getElementById("levelText");
const suggestionsList = document.getElementById("suggestions");

const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const quickButtons = document.querySelectorAll(".chip");

const factors = {
  car: 0.192,        // kg CO2e per km
  bus: 0.089,        // kg CO2e per km
  electricity: 0.82, // kg CO2e per kWh
  meatMeal: 5.0,     // kg CO2e per meal
  wasteBag: 0.25     // kg CO2e per bag
};

function round(value) {
  return Math.round(value * 10) / 10;
}

function addMessage(text, sender = "bot") {
  const message = document.createElement("div");
  message.className = `message ${sender}`;

  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = text;

  message.appendChild(bubble);
  chatBox.appendChild(message);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function getCarbonClass(total) {
  if (total < 200) return { label: "Low", percent: 25 };
  if (total < 500) return { label: "Moderate", percent: 55 };
  return { label: "High", percent: 85 };
}

function buildSuggestions(inputs, total) {
  const tips = [];

  if (inputs.car > 3) {
    tips.push("Use public transport, carpool, cycling, or walking for short trips.");
  }
  if (inputs.bus > 0 && inputs.car > inputs.bus) {
    tips.push("Try replacing some car travel with bus or metro travel.");
  }
  if (inputs.electricity > 6) {
    tips.push("Switch off lights, fans, and chargers when not in use.");
    tips.push("Use LED bulbs and keep AC at a moderate temperature.");
  }
  if (inputs.meat > 3) {
    tips.push("Try one or two plant-based meals per week to reduce emissions.");
  }
  if (inputs.waste > 1) {
    tips.push("Separate dry waste and wet waste properly to reduce landfill impact.");
  }
  if (total > 500) {
    tips.push("Track your footprint weekly and set a reduction goal.");
  }

  if (tips.length === 0) {
    tips.push("Great job! Your habits already look relatively climate-friendly.");
    tips.push("Keep tracking regularly and look for small improvements.");
  }

  return tips;
}

function calculateFootprint() {
  const inputs = {
    car: Number(carKm.value) || 0,
    bus: Number(busKm.value) || 0,
    electricity: Number(electricity.value) || 0,
    meat: Number(meatMeals.value) || 0,
    waste: Number(wasteBags.value) || 0
  };

  const monthly =
    (inputs.car * factors.car * 30) +
    (inputs.bus * factors.bus * 30) +
    (inputs.electricity * factors.electricity * 30) +
    (inputs.meat * factors.meatMeal * 4.33) +
    (inputs.waste * factors.wasteBag * 4.33);

  const total = round(monthly);
  totalEmission.textContent = `${total} kg CO₂e`;

  const status = getCarbonClass(total);
  rating.textContent = status.label;
  levelText.textContent = status.label;
  progressFill.style.width = `${status.percent}%`;

  if (status.label === "Low") progressFill.style.background = "#22c55e";
  if (status.label === "Moderate") progressFill.style.background = "#f59e0b";
  if (status.label === "High") progressFill.style.background = "#ef4444";

  const tips = buildSuggestions(inputs, total);
  suggestionsList.innerHTML = "";
  tips.forEach((tip) => {
    const li = document.createElement("li");
    li.textContent = tip;
    suggestionsList.appendChild(li);
  });

  addMessage(
    `Your estimated monthly footprint is ${total} kg CO₂e. Status: ${status.label}.`,
    "bot"
  );
}

function botReply(question) {
  const q = question.toLowerCase();

  if (q.includes("hello") || q.includes("hi")) {
    return "Hello! I am CarbonWise AI. Ask me about travel, electricity, food, waste, or carbon footprint reduction.";
  }

  if (q.includes("carbon") || q.includes("footprint")) {
    return "Carbon footprint is the amount of greenhouse gas emissions caused by your daily activities such as travel, electricity use, food, and waste.";
  }

  if (q.includes("travel") || q.includes("car") || q.includes("transport")) {
    return "To reduce travel emissions, use public transport, carpool, cycle, walk for short distances, and avoid unnecessary trips.";
  }

  if (q.includes("electricity") || q.includes("power") || q.includes("energy")) {
    return "To save electricity, switch off unused devices, use LED bulbs, use daylight, and reduce air-conditioner use.";
  }

  if (q.includes("food") || q.includes("meat") || q.includes("diet")) {
    return "Food choices matter. Eating more local and plant-based meals can reduce emissions compared to frequent high-meat diets.";
  }

  if (q.includes("waste") || q.includes("trash") || q.includes("garbage")) {
    return "To reduce waste emissions, separate wet and dry waste, recycle properly, reuse items, and avoid single-use plastics.";
  }

  if (q.includes("how")) {
    return "You can reduce emissions by traveling less in private vehicles, saving electricity, eating sustainably, and reducing waste.";
  }

  return "Sorry, I did not understand that. Please ask about carbon footprint, travel, electricity, food, or waste.";
}

function sendChatMessage() {
  const text = userInput.value.trim();
  if (!text) return;

  addMessage(text, "user");
  userInput.value = "";

  setTimeout(() => {
    addMessage(botReply(text), "bot");
  }, 400);
}

calculateBtn.addEventListener("click", calculateFootprint);
sendBtn.addEventListener("click", sendChatMessage);
userInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") sendChatMessage();
});

quickButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    userInput.value = btn.dataset.msg;
    sendChatMessage();
  });
});

window.addEventListener("load", () => {
  addMessage(
    "Welcome to CarbonWise AI. I can estimate your carbon footprint and suggest ways to reduce emissions.",
    "bot"
  );
  calculateFootprint();
});