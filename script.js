// script.js

// IDs das vagas controladas pelo Arduino
const vagas = ['vaga1', 'vaga2', 'vaga3'];

// Atualiza os carros no painel conforme os dados vindos do servidor
function atualizarVagas(dados) {
  vagas.forEach((id, index) => {
    const elemento = document.getElementById(id);
    if (!elemento) return;

    const status = dados[`vaga${index + 1}`];
    if (status === 'ocupada') {
      elemento.style.display = 'block'; // mostra o carro
    } else {
      elemento.style.display = 'none'; // esconde o carro
    }
  });

  // Vagas fixas (reservadas)
  document.getElementById('vaga4').style.display = 'block'; // Cadeirante
  document.getElementById('vaga5').style.display = 'block'; // Caminhão
}

// Faz a busca dos dados no servidor
async function buscarDados() {
  try {
    const response = await fetch('/vagas');
    const dados = await response.json();
    console.log("Status recebido:", dados);
    atualizarVagas(dados);
  } catch (error) {
    console.error('Erro ao buscar status das vagas:', error);
  }
}

// Atualiza a cada 2 segundos
setInterval(buscarDados, 2000);
buscarDados();
