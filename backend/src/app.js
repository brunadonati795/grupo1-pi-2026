// importa o framework Express (base do nosso backend)
import express from "express";

// importa o middleware de CORS (permite comunicação com frontend)
import cors from "cors";

// importa as rotas de projetos (onde ficam os endpoints tipo /projetos)
import projetosRoutes from "./routes/projetos.routes.js";

// cria a aplicação Express
const app = express();

// ativa o CORS (permite requisições de outros domínios, ex: app Flutter)
app.use(cors());

// permite que o servidor entenda JSON no body das requisições
app.use(express.json());

// define que todas as rotas de projetos terão prefixo "/api"
// exemplo: /api/projetos
app.use("/api", projetosRoutes);

// rota simples para testar se a API está funcionando
app.get("/", (req, res) => {
    res.send("API rodando");
});

// exporta o app para ser usado no server.js
export default app;
