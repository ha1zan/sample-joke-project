// Free API for jokes (no key): https://v2.jokeapi.dev/joke/Any?safe-mode
const API_URL = "https://v2.jokeapi.dev/joke/Any?safe-mode";
const ALL_URL = "https://v2.jokeapi.dev/joke/Any?safe-mode&amount=10"; // batch of jokes for short mode

const quoteTextEl = document.getElementById("quote-text");
const quoteAuthorEl = document.getElementById("quote-author");
const button = document.getElementById("btn");
const copyBtn = document.getElementById("copy");
const errorEl = document.getElementById("error");
const countEl = document.getElementById("laughs");

let mode = "random";   // random | short
let allJokes = null;   // cache for the short mode
let count = Number(localStorage.getItem("quotes-count")) || 0;
countEl.textContent = "#" + count;

async function getJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error("Network error: " + res.status);
  return res.json();
}

function formatJoke(j) {
  if (j.type === "single") {
    return { quote: j.joke, author: j.category };
  }
  return { quote: j.setup, author: j.delivery };
}

// random joke from the API, or a short one filtered by length
async function getQuote() {
  if (mode === "random") {
    const data = await getJson(API_URL);
    if (data.error) throw new Error(data.message || "JokeAPI error");
    return formatJoke(data);
  }
  if (!allJokes) {
    const data = await getJson(ALL_URL);
    if (data.error) throw new Error(data.message || "JokeAPI error");
    allJokes = data.jokes.map(formatJoke);
  }
  const pool = allJokes.filter((q) => q.quote.length <= 80);
  return pool.length ? pool[Math.floor(Math.random() * pool.length)] : allJokes[Math.floor(Math.random() * allJokes.length)];
}

async function loadQuote() {
  errorEl.textContent = "";
  quoteTextEl.textContent = "Loading...";
  quoteAuthorEl.textContent = "—";
  button.disabled = true;

  try {
    const data = await getQuote(); // { quote, author }
    quoteTextEl.textContent = data.quote;
    quoteAuthorEl.textContent = "— " + data.author;
    localStorage.setItem("quotes-count", ++count);
    countEl.textContent = "#" + count;
  } catch (err) {
    errorEl.textContent = "Failed to load the quote.";
    quoteTextEl.textContent = "Error.";
    quoteAuthorEl.textContent = "—";
    console.error(err);
  } finally {
    button.disabled = false;
  }
}

document.getElementById("tabs").addEventListener("click", (e) => {
  const tab = e.target.closest(".tab");
  if (!tab) return;
  document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("active", t === tab));
  mode = tab.dataset.mode;
  loadQuote();
});

copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(quoteTextEl.textContent + " " + quoteAuthorEl.textContent);
    copyBtn.textContent = "Copied!";
    setTimeout(() => (copyBtn.textContent = "Copy quote"), 1500);
  } catch (err) {
    errorEl.textContent = "Could not copy the quote.";
  }
});

button.addEventListener("click", loadQuote);

// Load the first joke on page load
loadQuote();