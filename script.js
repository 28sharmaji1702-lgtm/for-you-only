document.addEventListener("DOMContentLoaded", () => {
emailjs.init({
  publicKey: "nQ6M48D33FquOkfAM"
});
  const pages = document.querySelectorAll(".page");

  const state = {
    date: "",
    time: "",
    venue: "",
    menu: []
  };
// Disable past dates
const dateInput = document.getElementById("date");

const today = new Date();
today.setHours(0, 0, 0, 0);

const minDate = today.toISOString().split("T")[0];
dateInput.min = minDate;


  function showPage(id) {
    pages.forEach(p => p.classList.remove("active"));
    document.getElementById(id).classList.add("active");
    history.pushState(null, "", "#" + id);
  }

  history.pushState(null, "", "#page1");
  window.onpopstate = () => history.pushState(null, "", location.href);

  // ---------------- PAGE 1 ----------------
document.getElementById("yesBtn").onclick = () => {
  resetNoButton();
  showPage("page2");
};

// ---------- PLAYFUL NO BUTTON ----------

const phone = document.getElementById("phone");
const noBtn = document.getElementById("noBtn");

const sweetMsgs = [
  "Good try 😉",
  "Catch me 💕",
  "Almost 😜",
  "Too slow 🏃‍♀️",
  "Oops! 🌸",
  "Hehe 😝",
  "Not today 😏",
  "Try again 🩷",
  "You wish ✨",
  "Nice try 🥹",
  "Still chasing? 💖"
];

let initialized = false;
function resetNoButton() {
  const actions = document.querySelector(".actions");

  actions.appendChild(noBtn);

  noBtn.style.position = "absolute";
  noBtn.style.left = "";
  noBtn.style.top = "";
  noBtn.style.right = "0";
  noBtn.style.bottom = "0";

  initialized = false;
}

function createMsg(x, y){
  const t = document.createElement("div");
  t.className = "tease";
  t.innerText = sweetMsgs[Math.floor(Math.random()*sweetMsgs.length)];
  t.style.left = x + "px";
  t.style.top = y + "px";
  phone.appendChild(t);
  setTimeout(()=>t.remove(),2700);
}

function runAway(){

  // First hover: move button from .actions to .phone
  if(!initialized){

    const b = noBtn.getBoundingClientRect();
    const p = phone.getBoundingClientRect();

    const x = b.left - p.left;
    const y = b.top - p.top;

    phone.appendChild(noBtn);

    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
    noBtn.style.right = "auto";
    noBtn.style.bottom = "auto";

    initialized = true;
  }

  const oldX = parseFloat(noBtn.style.left);
  const oldY = parseFloat(noBtn.style.top);

  createMsg(oldX, oldY);

  const pad = 10;

  const maxX = phone.clientWidth - noBtn.offsetWidth - pad;
  const maxY = phone.clientHeight - noBtn.offsetHeight - pad;

  const newX = Math.random()*(maxX-pad)+pad;
  const newY = Math.random()*(maxY-pad)+pad;

  noBtn.style.left = newX + "px";
  noBtn.style.top = newY + "px";
}

["mouseenter","click","touchstart"].forEach(evt=>{
  noBtn.addEventListener(evt,e=>{
    e.preventDefault();
    runAway();
  });
});

  // ---------------- PAGE 2 ----------------

  document.getElementById("next2").onclick = () => {

  const d = document.getElementById("date").value;
  const t = document.getElementById("time").value;

  if (!d || !t) {
    alert("Please select date & time.");
    return;
  }

  const selected = new Date(d);
  selected.setHours(0, 0, 0, 0);

  if (selected < today) {
    alert("Past dates are not allowed 💕");
    return;
  }

  state.date = d;
  state.time = t;

  showPage("page3");
};

  // ---------------- PAGE 3 ----------------

  document.querySelectorAll(".venue").forEach(card => {

    card.onclick = () => {

      document
        .querySelectorAll(".venue")
        .forEach(v => v.classList.remove("selected"));

      card.classList.add("selected");

      state.venue = card.getAttribute("data");
    };

  });

  document.getElementById("next3").onclick = () => {

    if (!state.venue) {
      alert("Please choose a venue.");
      return;
    }

    showPage("page4");
  };

  // ---------------- PAGE 4 ----------------

  document.querySelectorAll(".food").forEach(card => {

    card.onclick = () => card.classList.toggle("selected");

  });

  document.getElementById("finish").onclick = () => {

    state.menu = [...document.querySelectorAll(".food.selected")].map(
      item => item.getAttribute("data")
    );
    const customFood = document.getElementById("otherFood").value.trim();

if (customFood !== "") {
  state.menu.push(customFood);
}
    if (state.menu.length === 0) {
      alert("Select at least one food item.");
      return;
    }

    document.getElementById("sDate").textContent =
      new Date(state.date).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric"
      });

    document.getElementById("sTime").textContent = state.time;
    document.getElementById("sVenue").textContent = state.venue;

    const menuBox = document.getElementById("sMenu");
    menuBox.innerHTML = "";

    state.menu.forEach(food => {
      const chip = document.createElement("span");
      chip.textContent = food;
      menuBox.appendChild(chip);
    });


const finishBtn = document.getElementById("finish");

finishBtn.disabled = true;
finishBtn.textContent = "Confirming your date... ❤️";

emailjs.send(
  "service_xto8xee",
  "template_vyrvz9n",
  {
    date: state.date,
    time: state.time,
    venue: state.venue,
    menu: state.menu.join(", ")
  }
)
.then(() => {

  finishBtn.disabled = false;
  finishBtn.textContent = "Confirm Date ❤️";

  showPage("page5");

})
.catch((error) => {

  finishBtn.disabled = false;
  finishBtn.textContent = "Confirm Date ❤️";

  alert("Couldn't send the invitation. Please try again.");
  console.error(error);

});

};   // ← finish.onclick yahan close hoga

});   // ← DOMContentLoaded yahan close hoga