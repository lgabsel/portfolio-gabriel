// Captura o formulário
const form = document.getElementById("form");

// Evento de envio
form.addEventListener("submit", function (event) {

    // Impede o envio padrão
    event.preventDefault();

    // Pegando os valores dos campos
    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let mensagem = document.getElementById("mensagem").value;

    // Validação dos campos
    if (nome === "" || email === "" || mensagem === "") {
        alert("Por favor, preencha todos os campos!");
        return;
    }

    // Validação simples de email
    if (!email.includes("@") || !email.includes(".")) {
        alert("Por favor, insira um email válido!");
        return;
    }

    // Simulação de envio
    alert("✅ Mensagem enviada com sucesso!");

    // Limpar formulário
    form.reset();
});

function trocarTema() {
  const body = document.body;
  const botao = document.getElementById("temaBtn");

  body.classList.toggle("dark");

  // Troca o ícone
  if (body.classList.contains("dark")) {
    botao.textContent = "☀️";
  } else {
    botao.textContent = "🌙";
  }
}

function toggleMenu() {
  const menu = document.getElementById("menu");
  menu.classList.toggle("active");
}

// Fecha o menu ao clicar em um link
const links = document.querySelectorAll(".menu-links a");

links.forEach(link => {
  link.addEventListener("click", () => {
    const menu = document.getElementById("menu");
    menu.classList.remove("active");
  });
});