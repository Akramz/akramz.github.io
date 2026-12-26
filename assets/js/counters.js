const base = document.currentScript.dataset.counter;
const count = (key) =>
  fetch(base + encodeURIComponent(key) + ".json")
    .then((res) => res.json())
    .then((data) => parseInt(String(data.count).replace(/\D/g, ""), 10) || 0)
    .catch(() => 0);

count(location.pathname).then((n) => {
  if (n >= 10) document.getElementById("views").textContent = `${n.toLocaleString()} views`;
});

const button = document.getElementById("upvote");
const key = button.dataset.key;
let voted = localStorage.getItem("voted:" + key) === "1";
let votes = 0;

const render = () => {
  button.querySelector("span").textContent = votes + (voted ? 1 : 0);
  button.setAttribute("aria-pressed", voted);
};

render();
count(key).then((n) => { votes = n; render(); });

button.addEventListener("click", () => {
  if (voted) return;
  voted = true;
  localStorage.setItem("voted:" + key, "1");
  render();
  window.goatcounter?.count?.({ path: key, title: document.title, event: true });
});

document.getElementById("copy").addEventListener("click", async (event) => {
  event.preventDefault();
  await navigator.clipboard.writeText(event.target.href);
  event.target.textContent = "Copied";
});
