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
