const express = require('express');
const app = express();
const port = 3001;

// rota GET
app.get('/professor_cadastro', (req, res) => {
  res.send('Página de cadastro de professor');
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
