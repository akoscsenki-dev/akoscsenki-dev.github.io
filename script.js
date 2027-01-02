// Your main domain
const DOMAIN = "https://akoscsenki-dev.github.io";

// Add projects here.
const projects = [
  {
    url: `${DOMAIN}/aqualune/`,
    name: "Aqualune",
    color: "#89dceb",
    text: "A stylistic offline hydration app for iOS and Android"
  },
  {
    url: `${DOMAIN}/webgames/`,
    name: "Web games",
    color: "#f5c2e7",
    text: "Small browser games made with HTML, CSS and JavaScript."
  },
  {
    url: `https://github.com/akoscsenki-dev/mauveppuccin-nvim-config`,
    name: "Mauveppuccin Neovim Config",
    color: "#a6e3a1",
    text: "A Catppuccin Mauve-themed opinionated neovim configuration"
  },
];

const list = document.getElementById("list");

for (const project of projects) {
  const url = new URL(project.url);
  const isExternal = url.origin !== new URL(DOMAIN).origin;

  const card = document.createElement("a");
  card.className = "card";
  card.href = url.href;
  card.style.setProperty("--tint", project.color);

  if (isExternal) {
    card.target = "_blank";
    card.rel = "noopener noreferrer";
  }

  const bar = document.createElement("div");
  bar.className = "bar";
  bar.textContent = url.host + url.pathname;

  const body = document.createElement("div");
  body.className = "body";

  const heading = document.createElement("h3");
  heading.textContent = project.name;

  const description = document.createElement("p");
  description.textContent = project.text;

  body.append(heading, description);
  card.append(bar, body);
  list.append(card);
}

// Automatically update copyright year
document.getElementById("year").textContent =
  new Date().getFullYear();
