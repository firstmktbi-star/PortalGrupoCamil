const form = document.getElementById("loginForm");
const erro = document.getElementById("erro");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const usuario = document.getElementById("usuario").value;
  const senha = document.getElementById("senha").value;

  if (usuario === "admin" && senha === "1234") {
    window.location.href = "dashboard.html"; // depois criamos essa página
  } else {
    erro.textContent = "Usuário ou senha inválidos!";
  }
});
