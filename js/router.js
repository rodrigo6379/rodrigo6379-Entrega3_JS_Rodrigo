import { setupFormValidation } from './formValidation.js';

const routes = {
  home: `
    <h2>Bem-vindo!</h2>
    <p>Esta é uma aplicação SPA criada com JavaScript.</p>
  `,
  sobre: `
    <h2>Sobre o Projeto</h2>
    <p>Este projeto foi desenvolvido para demonstrar manipulação do DOM, eventos e uso de localStorage.</p>
  `,
  contato: `
    <h2>Contato</h2>
    <form id="contactForm">
      <input type="text" id="nome" placeholder="Nome">
      <span id="nomeError" class="error"></span>

      <input type="email" id="email" placeholder="Email">
      <span id="emailError" class="error"></span>

      <textarea id="mensagem" placeholder="Mensagem"></textarea>
      <span id="mensagemError" class="error"></span>

      <button type="submit">Enviar</button>
    </form>
  `
};

export function navigate(hash) {
  const app = document.getElementById("app");
  const page = hash.replace("#", "") || "home";
  app.innerHTML = routes[page] || "<h2>Página não encontrada</h2>";

  if (page === "contato") {
    setupFormValidation();
  }
}