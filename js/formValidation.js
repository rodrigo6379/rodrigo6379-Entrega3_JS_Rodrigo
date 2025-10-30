import { saveMessage } from './storage.js';

export function setupFormValidation() {
  const form = document.getElementById("contactForm");

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    let valid = true;

    if (nome.length < 3) {
      document.getElementById("nomeError").textContent = "Nome deve ter ao menos 3 caracteres.";
      valid = false;
    } else document.getElementById("nomeError").textContent = "";

    if (!email.includes("@") || !email.includes(".")) {
      document.getElementById("emailError").textContent = "Email inválido.";
      valid = false;
    } else document.getElementById("emailError").textContent = "";

    if (mensagem.length < 5) {
      document.getElementById("mensagemError").textContent = "Mensagem muito curta.";
      valid = false;
    } else document.getElementById("mensagemError").textContent = "";

    if (valid) {
      saveMessage({ nome, email, mensagem });
      alert("Mensagem enviada com sucesso!");
      form.reset();
    }
  });
}