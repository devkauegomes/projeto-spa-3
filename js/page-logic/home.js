import { loadData } from "../lib/localStorage.js";

export const initHomePage = () => {
  const user = loadData("user");

  const welcomeEl = document.getElementById("welcome-message");

  if (user && user.name) {
    welcomeEl.textContent = `Bem-vindo de volta, ${user.name}!`;
  }
};
