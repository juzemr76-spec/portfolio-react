import React from "react";

function Projetos() {
  const projetos = [
    {
      id: 1,
      nome: "Site de Portfólio",
      descricao: "Meu primeiro portfólio utilizando HTML, CSS e JS."
    },
    {
      id: 2,
      nome: "App de Tarefas",
      descricao: "Aplicativo simples para gerenciar tarefas."
    },
    {
      id: 3,
      nome: "App de Agendamentos",
      descricao: "Agendamentos para consultas de forma eletrônica."
    }
  ];

  return (
    <section id="projetos">
      <h2>Meus Projetos</h2>
      <div className="projetos-container">
        {projetos.map((projeto) => (
          <div key={projeto.id} className="card">
            <h3>{projeto.nome}</h3>
            <p>{projeto.descricao}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projetos;