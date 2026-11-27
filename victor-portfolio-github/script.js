// Add your real profile URLs before publishing.
const profileLinks = {
  github: "https://github.com/",
  linkedin: "https://www.linkedin.com/"
};

document.querySelectorAll("[data-profile-link]").forEach((link) => {
  const profile = link.dataset.profileLink;
  if (profileLinks[profile]) link.href = profileLinks[profile];
});

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav");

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

document.querySelector("#year").textContent = new Date().getFullYear();
