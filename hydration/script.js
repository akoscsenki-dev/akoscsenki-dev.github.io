// Current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile navigation
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".desktop-nav");

menuButton.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

// Interactive theme preview: the swatches update the accent color.
const themes = {
  blue: { accent: "#89d4ff", caption: "A little blue, a lot of calm." },
  mauve: { accent: "#cba6f7", caption: "A soft mauve, when you want a change." },
  green: { accent: "#a6e3a1", caption: "A fresh, leafy kind of focus." },
  peach: { accent: "#fab387", caption: "A warm glow for your day." }
};

document.querySelectorAll(".swatch").forEach((swatch) => {
  swatch.addEventListener("click", () => {
    const theme = themes[swatch.dataset.theme];
    if (!theme) return;

    document.documentElement.style.setProperty("--mauve", theme.accent);
    document.querySelector(".theme-caption").textContent = theme.caption;

    document.querySelectorAll(".swatch").forEach((item) => {
      const selected = item === swatch;
      item.classList.toggle("selected", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
  });
});
