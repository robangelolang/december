
const CONFIG = {
  yourName: "Angeloooo",
  partnerName: "Babaaaaa",

  
  startDate: "2024-06-04",

  
 title: "🎄 Happy {time} Together! 🎄",

  
  message:
    "Happy monthsarry baba ko,\n" +
    "\n" +
    "Thank you for every laugh, every late-night chat/call, every kulitan, every little moment.\n" +
    "You are the best gift I got this year and all the years to come.\n" + 
    "\n" +
    "Here's to many more years and months together! I love you so much! 💖",

  
  signature: "Forever yours, baba mo na pasaway",

  
  christmas: true,

  
 photos: [
  { src: "hot1.jpg", caption: "<3" },
  { src: "hot2.jpg", caption: "Us time" },
  { src: "hot3.jpg", caption: "My favorite person" },
],
};




function getTogether(startStr) {
  const start = new Date(startStr + "T00:00:00");
  const now = new Date();
  let months = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth());
  if (now.getDate() < start.getDate()) months--;
  const days = Math.floor((now - start) / 86400000);
  return { months: Math.max(months, 0), days: Math.max(days, 0) };
}

function ordinal(n) {
  const s = ["th", "st", "nd", "rd"], v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

const { months, days } = getTogether(CONFIG.startDate);

document.getElementById("names").textContent = `${CONFIG.yourName} & ${CONFIG.partnerName}`;
const yrs = Math.floor(months / 12);
const mos = months % 12;
const timeText =
  (yrs ? `${yrs} Year${yrs > 1 ? "s" : ""}` : "") +
  (yrs && mos ? " & " : "") +
  (mos ? `${mos} Month${mos > 1 ? "s" : ""}` : "");

document.getElementById("title").textContent = CONFIG.title
  .replace("{time}", timeText)
  .replace("{n}th", ordinal(months))
  .replace("{n}", months);
document.getElementById("counter").textContent = `${days} days of loving you`;
document.title = `${CONFIG.yourName} & ${CONFIG.partnerName} 💕`;


const photosBox = document.getElementById("photos");
const tilts = [-4, 3, -2, 4, -3];

CONFIG.photos.slice(0, 5).forEach((photo, i) => {
  const card = document.createElement("figure");
  card.className = "polaroid";
  card.style.setProperty("--tilt", tilts[i] + "deg");
  card.style.setProperty("--delay", i * -1.1 + "s");

  const img = document.createElement("img");
  img.src = photo.src;
  img.alt = photo.caption || "Our photo";

  const cap = document.createElement("p");
  cap.textContent = photo.caption || "";

  card.append(img, cap);
  card.addEventListener("click", () => burstHearts(4));
  photosBox.appendChild(card);
});


const envelope = document.getElementById("envelope");
const letter = document.getElementById("letter");
const msgEl = document.getElementById("message");
const signEl = document.getElementById("sign");
const hint = document.getElementById("hint");
let opened = false;

envelope.addEventListener("click", () => {
  if (opened) return;
  opened = true;
  envelope.classList.add("open");
  envelope.setAttribute("aria-expanded", "true");
  hint.textContent = "";
  letter.hidden = false;
  burstHearts(14);
  typeText(CONFIG.message, msgEl, () => { signEl.textContent = CONFIG.signature; });
});

function typeText(text, el, done) {
  let i = 0;
  (function tick() {
    el.textContent = text.slice(0, ++i);
    if (i < text.length) setTimeout(tick, 35);
    else if (done) done();
  })();
}


function burstHearts(count) {
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const h = document.createElement("span");
      h.className = "heart";
      h.textContent = "♥";
      h.style.left = Math.random() * 100 + "vw";
      h.style.fontSize = 14 + Math.random() * 26 + "px";
      h.style.animationDuration = 3 + Math.random() * 3 + "s";
      document.body.appendChild(h);
      setTimeout(() => h.remove(), 6500);
    }, i * 120);
  }
}


if (CONFIG.christmas) {
  // String lights
  const lights = document.getElementById("lights");
  const colors = ["#ff4d5a", "#ffd34d", "#4dd68c", "#5aa9ff"];
  const count = Math.max(10, Math.floor(window.innerWidth / 45));
  for (let i = 0; i < count; i++) {
    const b = document.createElement("span");
    b.className = "bulb";
    b.style.setProperty("--c", colors[i % colors.length]);
    b.style.setProperty("--d", (i % 4) * 0.45 + "s");
    b.style.marginTop = 6 + Math.abs(Math.sin(i * 0.9)) * 14 + "px"; // wavy hang
    lights.appendChild(b);
  }

 
  function makeSnow() {
    const s = document.createElement("span");
    s.className = "snow";
    s.textContent = Math.random() > 0.5 ? "❄" : "•";
    s.style.left = Math.random() * 100 + "vw";
    s.style.fontSize = 10 + Math.random() * 16 + "px";
    s.style.setProperty("--drift", (Math.random() * 80 - 40) + "px");
    s.style.animationDuration = 6 + Math.random() * 6 + "s";
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 12500);
  }
  setInterval(makeSnow, 350);
}