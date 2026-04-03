import { Router } from "express";
import { listarProjetos } from "../controllers/projetos.controller.js";

const router = Router();

router.get("/projetos", listarProjetos);

export default router;
