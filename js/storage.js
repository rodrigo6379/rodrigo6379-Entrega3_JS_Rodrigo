export function saveMessage(data) {
  const messages = JSON.parse(localStorage.getItem("mensagens")) || [];
  messages.push(data);
  localStorage.setItem("mensagens", JSON.stringify(messages));
}