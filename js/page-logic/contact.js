import { saveData } from "../lib/localStorage.js";

export const initContactPage = () => {
  const form = document.getElementById("contact-form");
  const errorEl = document.getElementById("form-error");

  if (!form) return; // Segurança caso o elemento não exista

  // Evento: 'submit'
  form.addEventListener("submit", (event) => {
    event.preventDefault(); // Impede o envio real do formulário

    // Limpa erros anteriores
    errorEl.textContent = "";
    errorEl.style.display = "none";

    // Coleta dados do formulário
    const name = form.elements.name.value;
    const email = form.elements.email.value;

    // 1. Verificação de consistência de dados
    if (!name || !email) {
      showError("Preenchimento incorreto. Nome e Email são obrigatórios.");
      return;
    }

    // 2. Verificação simples de formato de email
    if (!email.includes("@") || !email.includes(".")) {
      showError("Preenchimento incorreto. O formato do email é inválido.");
      return;
    }

    // Se tudo estiver OK:
    alert("Formulário enviado com sucesso!");

    // Salva o nome no Local Storage (Objetivo da Atividade)
    saveData("user", { name: name });

    form.reset(); // Limpa o formulário
  });

  // Função auxiliar para mostrar o aviso ao usuário
  function showError(message) {
    errorEl.textContent = message;
    errorEl.style.display = "block";
  }
};
