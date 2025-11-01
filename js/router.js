const routes = {
  "/": "/pages/home.html",
  "/about": "/pages/about.html",
  "/contact": "/pages/contact.html",
};

const rootEl = document.getElementById("app-root");

const handleLocation = async () => {
  const path = window.location.pathname;

  const route = routes[path] || routes["/"];

  try {
    const response = await fetch(route);
    if (!response.ok) throw new Error("Página não encontrada");

    const html = await response.text();

    rootEl.innerHTML = html;

    if (path === "/contact") {
      const { initContactPage } = await import("./page-logic/contact.js");
      initContactPage();
    } else if (path === "/") {
      const { initHomePage } = await import("./page-logic/home.js");
      initHomePage();
    }
  } catch (error) {
    console.error("Erro ao carregar página:", error);
    rootEl.innerHTML = "<h1>Erro 404 - Página não encontrada</h1>";
  }
};

const navigateTo = (url) => {
  window.history.pushState({}, "", url);
  handleLocation();
};

export const initializeRouter = () => {
  document.body.addEventListener("click", (event) => {
    if (event.target.matches("[data-link]")) {
      event.preventDefault();
      navigateTo(event.target.href);
    }
  });

  window.addEventListener("popstate", handleLocation);

  handleLocation();
};
