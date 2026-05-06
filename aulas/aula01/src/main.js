import './style.css'
const form = document.getElementById("loginForm");
const matricula = document.getElementById("matricula");
const senha = document.getElementById("senha");
const erro = document.getElementById("erro");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  erro.textContent = "";

  if (matricula.value === "" && senha.value === "") {
    erro.textContent = "Preencha matrícula e senha!";
    return;
  }

  if (matricula.value === "") {
    erro.textContent = "Preencha a matrícula!";
    return;
  }

  if (senha.value === "") {
    erro.textContent = "Preencha a senha!";
    return;
  }

  // LOGIN OK
  window.location.href = "home.html";
});