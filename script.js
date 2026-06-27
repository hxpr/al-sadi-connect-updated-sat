let currentLanguage = "en";

let step = 0;

let answers = {
  need: "",
  name: "",
  phone: "",
  location: "",
  details: ""
};

function setLanguage(lang) {
  currentLanguage = lang;

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.body.classList.toggle("rtl", lang === "ar");

  document.querySelectorAll("[data-en]").forEach(element => {
    element.textContent = element.getAttribute(`data-${lang}`);
  });

  if (document.getElementById("enBtn")) {
    document.getElementById("enBtn").classList.toggle("active", lang === "en");
    document.getElementById("arBtn").classList.toggle("active", lang === "ar");
  }
}

function chooseNeed(text) {
  const box = document.getElementById("clientNeed");
  if (box) box.value = text;
}

function startAI() {
  const need = document.getElementById("clientNeed").value.trim();

  if (need === "") {
    alert("Please enter your request first.");
    return;
  }

  answers.need = need;
  step = 1;

  document.getElementById("needBox").classList.add("hidden");
  document.getElementById("chatBox").classList.remove("hidden");

  const chat = document.getElementById("chatMessages");

  chat.innerHTML = `
    <div class="bot">Hello 👋 Welcome to Al-Sadi AI.</div>
    <div class="user">${answers.need}</div>
    <div class="bot">May I have your name?</div>
  `;
}

function sendChatAnswer() {
  const input = document.getElementById("chatInput");
  const value = input.value.trim();

  if (value === "") return;

  const chat = document.getElementById("chatMessages");

  chat.innerHTML += `<div class="user">${value}</div>`;

  if (step === 1) {
    answers.name = value;
    chat.innerHTML += `<div class="bot">Thank you. What is your phone number?</div>`;
    step = 2;
  } else if (step === 2) {
    answers.phone = value;
    chat.innerHTML += `<div class="bot">Which area is your project located in?</div>`;
    step = 3;
  } else if (step === 3) {
    answers.location = value;
    chat.innerHTML += `<div class="bot">Please give a short description of your project or issue.</div>`;
    step = 4;
  } else if (step === 4) {
    answers.details = value;

    chat.innerHTML += `
      <div class="bot">
        Perfect. I prepared your consultation summary.
        <br><br>
        Click the button below to generate your ticket and continue to WhatsApp.
      </div>
    `;

    document.getElementById("generateBtn").classList.remove("hidden");
    document.getElementById("chatInputArea").classList.add("hidden");
  }

  input.value = "";
  chat.scrollTop = chat.scrollHeight;
}

function detectService(text) {
  text = text.toLowerCase();

  if (text.includes("villa") || text.includes("home") || text.includes("house")) {
    return "Residential Project / Architectural Design";
  }

  if (text.includes("structural") || text.includes("structure")) {
    return "Structural Consultation";
  }

  if (text.includes("approval") || text.includes("permit") || text.includes("government")) {
    return "Government Approvals";
  }

  if (text.includes("follow")) {
    return "Project Follow-up";
  }

  return "General Engineering Consultation";
}

function generateTicket() {
  const ticket = "AS-2026-" + Math.floor(1000 + Math.random() * 9000);
  const service = detectService(answers.need + " " + answers.details);

  const message =
`Hello Al-Sadi Engineering Consultant,

I would like to request a free consultation.

Ticket Number: ${ticket}

Client Name: ${answers.name}
Client Phone: ${answers.phone}
Project Location: ${answers.location}

Requested Service:
${service}

Client Request:
${answers.need}

Additional Details:
${answers.details}

I also saw the 30% discount when signing a contract.

Thank you.`;

  window.open(
    "https://wa.me/96555903838?text=" + encodeURIComponent(message),
    "_blank"
  );
}