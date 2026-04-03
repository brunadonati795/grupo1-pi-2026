import * as ProjetoModel from "../models/projetos.models.js";

export const criarProjeto = async (req,res) => {
  try {
    const novoProjeto = req.body;

    const id = await ProjetoModel.createProjeto(novoProjeto);

    res.status(201).json({
      message: "projeto criado com sucesso",
      id
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao criar projeto" });
  }
}

export const listarProjetos = (req, res) => {
  const projetos = [
    {
      id: 1,
      titulo: "Projeto de Lei 001/2026",
      status: "em_discussao",
      resumo: "Cria programa de incentivo à agricultura familiar."
    },
    {
      id: 2,
      titulo: "Projeto de Lei 002/2026",
      status: "aprovado",
      resumo: "Define novas regras para coleta de lixo."
    }
  ];

  res.json(projetos);
};
