import express from "express";
import cors from "cors";

import projetosRoutes from "./routes/projetos.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", projetosRoutes)

app.get("/", (req, res) => {
    res.send("API rodando");
});

export default app;