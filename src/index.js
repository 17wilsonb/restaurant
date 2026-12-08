import "./styles.css";

const homeButton = document.getElementById("home");
homeButton.addEventListener("click", () => {
  // Clear existing content
  const content = document.getElementById("content");
  content.replaceChildren();

  // Load homepage content
  import("./homepage_content.js");
});

const menuButton = document.getElementById("menu");
menuButton.addEventListener("click", () => {
  // Clear existing content
  const content = document.getElementById("content");
  content.replaceChildren();

  // Load menu content
  import("./menu_content.js");
});

const aboutButton = document.getElementById("about");
aboutButton.addEventListener("click", () => {
  // Clear existing content
  const content = document.getElementById("content");
  content.replaceChildren();

  // Load about content
  import("./about_content.js");
});