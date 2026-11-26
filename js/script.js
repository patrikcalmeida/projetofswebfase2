/* Volta para a página inicial depois de 2 minutos sem atividade */
const TEMPO_INATIVO = 2 * 60 * 1000;
let temporizador;

function voltaParaInicio() {
  window.location = "index.html";
}

function reiniciaTemporizador() {
  clearTimeout(temporizador);
  temporizador = setTimeout(voltaParaInicio, TEMPO_INATIVO);
}

if (document.getElementById("carrossel") === null) {
  reiniciaTemporizador();
  // Qualquer movimento do mouse, tecla ou clique reinicia a contagem
  document.addEventListener("mousemove", reiniciaTemporizador);
  document.addEventListener("keydown", reiniciaTemporizador);
  document.addEventListener("click", reiniciaTemporizador);
}

/* Formulário de agendamento */
const form = document.getElementById("form-cadastro");

if (form) {
  const agenda = document.getElementById("agenda");

  // Não deixa escolher uma data que já passou
  const agora = new Date();
  agora.setMinutes(agora.getMinutes() - agora.getTimezoneOffset()); // horário local
  agenda.min = agora.toISOString().slice(0, 16);

  form.addEventListener("submit", function (evento) {
    evento.preventDefault(); // não recarrega a página

    // Precisa marcar pelo menos um serviço
    const servicos = [];
    if (document.getElementById("srv-banho").checked) servicos.push("Banho");
    if (document.getElementById("srv-tosa").checked) servicos.push("Tosa");

    if (servicos.length === 0) {
      document.getElementById("resultado").innerHTML = "Escolha pelo menos um serviço: banho e/ou tosa.";
      return;
    }

    const metodo = document.querySelector('input[name="metodo"]:checked').value;
    const quando = new Date(agenda.value).toLocaleString();

    document.getElementById("resultado").innerHTML =
      "Agendamento realizado para " + document.getElementById("pet-nome").value +
      ": " + servicos.join(" e ") + " (" + metodo + ") em " + quando + ".";
  });
}
