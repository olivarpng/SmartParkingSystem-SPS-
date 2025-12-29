// ======================
// Importação dos módulos
// ======================
const express = require('express');
const { SerialPort } = require('serialport');
const { ReadlineParser } = require('@serialport/parser-readline');
const path = require('path');

// ======================
// Configuração do servidor
// ======================
const app = express();
const port = 3000;

// ======================
// Status inicial das vagas
// ======================
let status = {
  vaga1: "livre",
  vaga2: "livre",
  vaga3: "livre"
};

// ======================
// Configuração do Arduino (Serial)
// ======================
const serialPort = new SerialPort({ path: 'COM4', baudRate: 9600 });
const parser = serialPort.pipe(new ReadlineParser({ delimiter: '\n' }));

// Recebe dados do Arduino
parser.on('data', (data) => {
  const leitura = data.trim().toUpperCase(); // padroniza
  console.log("Arduino:", leitura);

  // Atualiza status de cada vaga
  if (leitura.startsWith("VAGA1")) status.vaga1 = leitura.split(":")[1].toLowerCase();
  if (leitura.startsWith("VAGA2")) status.vaga2 = leitura.split(":")[1].toLowerCase();
  if (leitura.startsWith("VAGA3")) status.vaga3 = leitura.split(":")[1].toLowerCase();
});

// ======================
// Servir arquivos estáticos (HTML, CSS, JS, imagens)
// ======================
app.use(express.static(path.join(__dirname, 'public')));

// ======================
// Rotas
// ======================

// Página principal
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Endpoint de status das vagas (JSON)
app.get('/vagas', (req, res) => {
  res.json(status);
});

// ======================
// Inicializar servidor
// ======================
app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
