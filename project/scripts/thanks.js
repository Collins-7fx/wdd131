const params = new URLSearchParams(window.location.search);
const name = params.get("name");

if (name) {
  document.getElementById("thanks").textContent = `Thank you, ${name}. We have received your message and will reply soon.`;
}