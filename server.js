const express = require('express');
const { WebSocketServer } = require('ws');
const app = express();
app.use(express.json());

const server = require('http').createServer(app);
const wss = new WebSocketServer({ server });

// Rastreia conexões para detectar leak
let totalConexoes = 0;
let conexoesAtivas = 0;

wss.on('connection', (ws) => {
  totalConexoes++;
  conexoesAtivas++;

  ws.on('close', () => {
    conexoesAtivas--;
  });

  ws.on('message', (msg) => {
    ws.send('echo: ' + msg.toString());
  });
});

app.get('/stats', (req, res) => {
  res.json({ totalConexoes, conexoesAtivas, wsClients: wss.clients.size });
});

// BUG: simulação de componente que cria WS mas não fecha ao desmontar
// Em React: useEffect sem cleanup = nova conexão a cada re-render
app.get('/simular-leak', async (req, res) => {
  // Simula 5 "montagens" do componente sem cleanup
  const WebSocket = require('ws');
  for (let i = 0; i < 5; i++) {
    const ws = new WebSocket('ws://localhost:' + server.address().port);
    // BUG: nunca fecha (simula componente sem cleanup no useEffect)
  }
  await new Promise(r => setTimeout(r, 200));
  res.json({ stats: { totalConexoes, conexoesAtivas } });
});

server.listen(3000);
