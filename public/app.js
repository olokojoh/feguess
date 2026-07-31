const games = [
  "Shadow Dragon",
  "Echoes",
  "New Mystery",
  "Genealogy",
  "Thracia 776",
  "Binding Blade",
  "Blazing Blade",
  "Sacred Stones",
  "Path of Radiance",
  "Radiant Dawn",
  "Awakening",
  "Fates",
  "Three Houses",
  "Engage",
];

const characters = [
  { name: "Marth", game: "Shadow Dragon", gender: "Male", weapon: ["Sword"], class: "Lord", movement: "Infantry", hair: ["Blue"], tier: "Unique" },
  { name: "Caeda", game: "Shadow Dragon", gender: "Female", weapon: ["Lance"], class: "Pegasus Knight", movement: "Flying", hair: ["Blue"], tier: "Unpromoted" },
  { name: "Tiki", game: "Shadow Dragon", gender: "Female", weapon: ["Dragonstone"], class: "Manakete", movement: "Infantry", hair: ["Green"], tier: "Unique" },
  { name: "Alm", game: "Echoes", gender: "Male", weapon: ["Sword", "Bow"], class: "Fighter", movement: "Infantry", hair: ["Green"], tier: "Unique" },
  { name: "Celica", game: "Echoes", gender: "Female", weapon: ["Sword", "Black Magic"], class: "Priestess", movement: "Infantry", hair: ["Red"], tier: "Unique" },
  { name: "Kris", game: "New Mystery", gender: "Variable", weapon: ["Sword"], class: "Myrmidon", movement: "Infantry", hair: ["Blue"], tier: "Unpromoted" },
  { name: "Sigurd", game: "Genealogy", gender: "Male", weapon: ["Sword", "Lance"], class: "Lord", movement: "Cavalry", hair: ["Blue"], tier: "Unique" },
  { name: "Deirdre", game: "Genealogy", gender: "Female", weapon: ["Light Magic", "Staff"], class: "Shaman", movement: "Infantry", hair: ["Silver"], tier: "Unique" },
  { name: "Leif", game: "Thracia 776", gender: "Male", weapon: ["Sword"], class: "Lord", movement: "Infantry", hair: ["Brown"], tier: "Unique" },
  { name: "Roy", game: "Binding Blade", gender: "Male", weapon: ["Sword"], class: "Lord", movement: "Infantry", hair: ["Red"], tier: "Unique" },
  { name: "Lyn", game: "Blazing Blade", gender: "Female", weapon: ["Sword", "Bow"], class: "Lord", movement: "Infantry", hair: ["Green"], tier: "Unique" },
  { name: "Hector", game: "Blazing Blade", gender: "Male", weapon: ["Axe"], class: "Lord", movement: "Infantry", hair: ["Blue"], tier: "Unique" },
  { name: "Eliwood", game: "Blazing Blade", gender: "Male", weapon: ["Sword"], class: "Lord", movement: "Infantry", hair: ["Red"], tier: "Unique" },
  { name: "Eirika", game: "Sacred Stones", gender: "Female", weapon: ["Sword"], class: "Lord", movement: "Infantry", hair: ["Blue"], tier: "Unique" },
  { name: "Ephraim", game: "Sacred Stones", gender: "Male", weapon: ["Lance"], class: "Lord", movement: "Infantry", hair: ["Blue"], tier: "Unique" },
  { name: "Ike", game: "Path of Radiance", gender: "Male", weapon: ["Sword"], class: "Ranger", movement: "Infantry", hair: ["Blue"], tier: "Unpromoted" },
  { name: "Micaiah", game: "Radiant Dawn", gender: "Female", weapon: ["Light Magic"], class: "Light Mage", movement: "Infantry", hair: ["Silver"], tier: "Unpromoted" },
  { name: "Chrom", game: "Awakening", gender: "Male", weapon: ["Sword"], class: "Lord", movement: "Infantry", hair: ["Blue"], tier: "Unique" },
  { name: "Robin", game: "Awakening", gender: "Variable", weapon: ["Sword", "Black Magic"], class: "Tactician", movement: "Infantry", hair: ["White"], tier: "Unique" },
  { name: "Lucina", game: "Awakening", gender: "Female", weapon: ["Sword"], class: "Lord", movement: "Infantry", hair: ["Blue"], tier: "Unique" },
  { name: "Corrin", game: "Fates", gender: "Variable", weapon: ["Sword", "Dragonstone"], class: "Nohr Prince", movement: "Infantry", hair: ["Silver"], tier: "Unique" },
  { name: "Azura", game: "Fates", gender: "Female", weapon: ["Lance"], class: "Songstress", movement: "Infantry", hair: ["Blue"], tier: "Unique" },
  { name: "Byleth", game: "Three Houses", gender: "Variable", weapon: ["Sword"], class: "Commoner", movement: "Infantry", hair: ["Green"], tier: "Unique" },
  { name: "Edelgard", game: "Three Houses", gender: "Female", weapon: ["Axe"], class: "Noble", movement: "Infantry", hair: ["Silver"], tier: "Unique" },
  { name: "Dimitri", game: "Three Houses", gender: "Male", weapon: ["Lance"], class: "Noble", movement: "Infantry", hair: ["Blonde"], tier: "Unique" },
  { name: "Claude", game: "Three Houses", gender: "Male", weapon: ["Bow"], class: "Noble", movement: "Infantry", hair: ["Brown"], tier: "Unique" },
  { name: "Alear", game: "Engage", gender: "Variable", weapon: ["Sword"], class: "Dragon Child", movement: "Infantry", hair: ["Red", "Blue"], tier: "Unique" },
  { name: "Alfred", game: "Engage", gender: "Male", weapon: ["Lance"], class: "Noble", movement: "Cavalry", hair: ["Blonde"], tier: "Unique" },
  { name: "Céline", game: "Engage", gender: "Female", weapon: ["Sword", "Black Magic", "Staff"], class: "Noble", movement: "Infantry", hair: ["Blonde"], tier: "Unique" },
  { name: "Diamant", game: "Engage", gender: "Male", weapon: ["Sword"], class: "Lord", movement: "Infantry", hair: ["Red"], tier: "Unique" },
  { name: "Ivy", game: "Engage", gender: "Female", weapon: ["Black Magic", "Staff"], class: "Wing Tamer", movement: "Flying", hair: ["Black"], tier: "Unique" },
];

const mode = document.body.dataset.mode;
const maxAttempts = 8;
const input = document.querySelector("#character-input");
const form = document.querySelector("#guess-form");
const suggestions = document.querySelector("#suggestions");
const rows = document.querySelector("#guess-rows");
const board = document.querySelector("#guess-board");
const message = document.querySelector("#form-message");
const attemptCount = document.querySelector("#attempt-count");
const pips = document.querySelector("#attempt-pips");
const clueCard = document.querySelector(".clue-card");
const helpDialog = document.querySelector("#help-dialog");

let guesses = [];
let complete = false;
let soundEnabled = true;
let target = getTarget();

function utcDay() {
  return Math.floor(Date.now() / 86400000);
}

function dailyIndex(day) {
  let h = day ^ 0x9e3779b9;
  h = Math.imul(h ^ (h >>> 16), 0x45d9f3b);
  h = Math.imul(h ^ (h >>> 13), 0x45d9f3b);
  h ^= h >>> 16;
  return (h >>> 0) % characters.length;
}

// Walk the picks forward from day 0 so the repeat guard compares against
// yesterday's final pick, not its raw hash.
function dailyTargetIndex(day) {
  let prev = dailyIndex(0);
  for (let d = 1; d <= day; d += 1) {
    let index = dailyIndex(d);
    if (index === prev) index = (index + 1) % characters.length;
    prev = index;
  }
  return prev;
}

function getTarget() {
  if (mode === "daily") return characters[dailyTargetIndex(utcDay())];
  return characters[Math.floor(Math.random() * characters.length)];
}

function storageKey() {
  return `fe-guess-daily-${utcDay()}`;
}

function saveDaily() {
  if (mode !== "daily") return;
  localStorage.setItem(storageKey(), JSON.stringify(guesses.map((guess) => guess.name)));
}

function restoreDaily() {
  if (mode !== "daily") return;
  const saved = JSON.parse(localStorage.getItem(storageKey()) || "[]");
  saved.forEach((name) => {
    const character = characters.find((item) => item.name === name);
    if (character && !guesses.some((guess) => guess.name === name)) {
      guesses.push(character);
      renderGuess(character);
    }
  });
  complete = guesses.some((guess) => guess.name === target.name) || guesses.length >= maxAttempts;
  renderPips();
  if (complete) showResult();
}

function renderPips() {
  pips.replaceChildren();
  for (let index = 0; index < maxAttempts; index += 1) {
    const pip = document.createElement("span");
    if (index < guesses.length) pip.className = "used";
    pips.append(pip);
  }
  const remaining = Math.max(0, maxAttempts - guesses.length);
  attemptCount.textContent = remaining;
  pips.setAttribute("aria-label", `${remaining} attempts remaining`);
}

function normalize(value) {
  return value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

function arrayStatus(guessValue, targetValue) {
  const guess = new Set(guessValue);
  const answer = new Set(targetValue);
  if (guess.size === answer.size && [...guess].every((item) => answer.has(item))) return "exact";
  if ([...guess].some((item) => answer.has(item))) return "partial";
  return "wrong";
}

function valueStatus(guessValue, targetValue) {
  return guessValue === targetValue ? "exact" : "wrong";
}

function classStatus(guessValue, targetValue) {
  if (guessValue === targetValue) return "exact";
  const martial = ["Lord", "Ranger", "Fighter", "Myrmidon", "Noble", "Nohr Prince", "Dragon Child"];
  const magic = ["Priestess", "Shaman", "Light Mage", "Tactician", "Songstress"];
  if ([martial, magic].some((group) => group.includes(guessValue) && group.includes(targetValue))) return "partial";
  return "wrong";
}

function gameStatus(game) {
  if (game === target.game) return { status: "exact", direction: "" };
  const guessIndex = games.indexOf(game);
  const targetIndex = games.indexOf(target.game);
  return {
    status: "wrong",
    direction: targetIndex < guessIndex ? "← Earlier" : "Later →",
  };
}

function cell(value, status, direction = "") {
  const td = document.createElement("td");
  td.className = status;
  td.textContent = Array.isArray(value) ? value.join(" · ") : value;
  if (direction) {
    const span = document.createElement("span");
    span.className = "direction";
    span.textContent = direction;
    td.append(span);
  }
  return td;
}

function renderGuess(character) {
  board.hidden = false;
  const tr = document.createElement("tr");
  const name = document.createElement("td");
  name.className = "character-cell";
  name.textContent = character.name;
  tr.append(name);
  const game = gameStatus(character.game);
  tr.append(
    cell(character.game, game.status, game.direction),
    cell(character.gender, valueStatus(character.gender, target.gender)),
    cell(character.weapon, arrayStatus(character.weapon, target.weapon)),
    cell(character.class, classStatus(character.class, target.class)),
    cell(character.movement, valueStatus(character.movement, target.movement)),
    cell(character.hair, arrayStatus(character.hair, target.hair)),
    cell(character.tier, valueStatus(character.tier, target.tier)),
  );
  rows.prepend(tr);
}

function playTone(won) {
  if (!soundEnabled || !window.AudioContext) return;
  const context = new AudioContext();
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.frequency.value = won ? 660 : 220;
  gain.gain.setValueAtTime(0.08, context.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.18);
  oscillator.connect(gain).connect(context.destination);
  oscillator.start();
  oscillator.stop(context.currentTime + 0.18);
}

function submitGuess(character) {
  if (complete) return;
  if (guesses.some((guess) => guess.name === character.name)) {
    message.textContent = "You already guessed that character.";
    return;
  }
  guesses.push(character);
  renderGuess(character);
  renderPips();
  saveDaily();
  input.value = "";
  closeSuggestions();
  message.textContent = "";

  const won = character.name === target.name;
  if (won || guesses.length >= maxAttempts) {
    complete = true;
    playTone(won);
    showResult();
  }
}

function showResult() {
  document.querySelector(".result-banner")?.remove();
  const won = guesses.some((guess) => guess.name === target.name);
  const banner = document.createElement("section");
  banner.className = "result-banner";
  banner.innerHTML = `
    <h2>${won ? "Correct! Well played." : "The campaign ends here."}</h2>
    <p>The character was <strong>${target.name}</strong> from ${target.game}.</p>
  `;
  if (mode === "infinite") {
    const button = document.createElement("button");
    button.className = "primary-cta";
    button.type = "button";
    button.textContent = "Start another round";
    button.addEventListener("click", resetInfinite);
    banner.append(button);
  } else {
    const link = document.createElement("a");
    link.className = "primary-cta";
    link.href = "/unlimited/";
    link.textContent = "Keep playing unlimited →";
    banner.append(link);
  }
  clueCard.before(banner);
  input.disabled = true;
  form.querySelector("button[type='submit']").disabled = true;
}

function resetInfinite() {
  target = getTarget();
  guesses = [];
  complete = false;
  rows.replaceChildren();
  board.hidden = true;
  input.disabled = false;
  form.querySelector("button[type='submit']").disabled = false;
  document.querySelector(".result-banner")?.remove();
  message.textContent = "";
  renderPips();
  input.focus();
}

function matchingCharacters(query) {
  const search = normalize(query.trim());
  return characters
    .filter((character) => !guesses.some((guess) => guess.name === character.name))
    .filter((character) => !search || normalize(character.name).includes(search))
    .slice(0, 7);
}

function showSuggestions() {
  if (complete) return;
  const matches = matchingCharacters(input.value);
  suggestions.replaceChildren();
  matches.forEach((character) => {
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("role", "option");
    const name = document.createElement("span");
    name.textContent = character.name;
    const game = document.createElement("small");
    game.textContent = character.game;
    button.append(name, game);
    button.addEventListener("click", () => submitGuess(character));
    suggestions.append(button);
  });
  suggestions.hidden = matches.length === 0;
  input.setAttribute("aria-expanded", String(matches.length > 0));
}

function closeSuggestions() {
  suggestions.hidden = true;
  input.setAttribute("aria-expanded", "false");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const search = normalize(input.value.trim());
  const character = characters.find((item) => normalize(item.name) === search);
  if (!character) {
    message.textContent = "Choose a character from the suggestion list.";
    showSuggestions();
    return;
  }
  submitGuess(character);
});

input.addEventListener("input", showSuggestions);
input.addEventListener("focus", showSuggestions);
document.addEventListener("click", (event) => {
  if (!form.contains(event.target)) closeSuggestions();
});

document.querySelector("#sound-toggle").addEventListener("click", (event) => {
  soundEnabled = !soundEnabled;
  event.currentTarget.textContent = soundEnabled ? "♪" : "×";
  event.currentTarget.setAttribute("aria-label", soundEnabled ? "Turn sound off" : "Turn sound on");
});

document.querySelector("#help-open").addEventListener("click", () => helpDialog.showModal());
document.querySelector("#help-close").addEventListener("click", () => helpDialog.close());
document.querySelector("#help-got-it").addEventListener("click", () => helpDialog.close());
helpDialog.addEventListener("click", (event) => {
  if (event.target === helpDialog) helpDialog.close();
});

renderPips();
restoreDaily();
