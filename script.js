document.getElementById("meuFormulario").addEventListener("submit", function(event) {
  event.preventDefault(); // evita o envio do formulário

  // Pegando os valores dos campos
  const valorA = parseFloat(document.getElementById("valorA").value);
  const valorB = parseFloat(document.getElementById("valorB").value);

  const mensagem = document.getElementById("mensagem");

  // Validação: B deve ser maior que A
  if (valorB > valorA) {
    mensagem.textContent = "✅ Formulário válido! B é maior que A.";
    mensagem.style.color = "green";
  } else {
    mensagem.textContent = "❌ Formulário inválido. B deve ser maior que A.";
    mensagem.style.color = "red";
  }
});