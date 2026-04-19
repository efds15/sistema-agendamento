import express from "express";
import routes from "./routes.js"; // aponta para src/routes.js

const app = express();

// habilita análise de corpo JSON
app.use(express.json());

// serve arquivos estáticos da pasta pública (index.html, script.js, style.css, etc.)
// ao executar `node src/index.js` a partir da raiz do projeto, a pasta public fica acessível
app.use(express.static("public"));

// rotas da aplicação (API)
app.use(routes);

const port = process.env.PORT || 3000;

app.listen(port)
  .on("listening", () => {
    console.log(`Servidor rodando na porta ${port}`);
  })
  .on("error", (err) => {
    if (err.code === "EADDRINUSE") {
      console.error(`Erro: porta ${port} já está em uso. Reinicie o processo ou use outra porta.`);
      process.exit(1);
    }
    console.error("Erro ao iniciar servidor:", err);
    process.exit(1);
  });