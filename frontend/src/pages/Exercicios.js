import { useState } from "react";

const exercicios = [
  {
    nome: "Supino",
    descricao: "Trabalha peito, tríceps e ombro",
    imagem: "https://via.placeholder.com/300",
    musculo: "peito",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    nome: "Agachamento",
    descricao: "Trabalha pernas e glúteos",
    imagem: "https://via.placeholder.com/300",
    musculo: "perna",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  }
];

const adicionarTreino = (exercicio) => {
  const atual = JSON.parse(localStorage.getItem("treino")) || [];

  // 🔥 verifica se já existe pelo nome
  const jaExiste = atual.some(e => e.nome === exercicio.nome);

  if (jaExiste) {
    alert("Esse exercício já está no treino!");
    return;
  }

  const novo = [...atual, { ...exercicio, feito: false }];

  localStorage.setItem("treino", JSON.stringify(novo));

  alert("Adicionado ao treino!");
};

function Exercicios() {
  const [filtro, setFiltro] = useState("todos");

  const filtrados =
    filtro === "todos"
      ? exercicios
      : exercicios.filter(e => e.musculo === filtro);

  return (
    <div className="container">
      <h1>Exercícios</h1>

      {/* Botões */}
      <button onClick={() => setFiltro("todos")}>Todos</button>
      <button onClick={() => setFiltro("peito")}>Peito</button>
      <button onClick={() => setFiltro("perna")}>Perna</button>
      
      {/* 🔥 GRID AQUI */}
      <div className="grid">
        {filtrados.map((ex, index) => (
          <div className="card" key={index}>
            <img src={ex.imagem} alt={ex.nome} />
            <h3>{ex.nome}</h3>
            <p>{ex.descricao}</p>

            <iframe
              width="100%"
              height="180"
              style={{ borderRadius: "8px" }}
              src={ex.video}
              title={ex.nome}
            ></iframe>

            
            <button onClick={() => adicionarTreino(ex)}>
              Adicionar ao treino
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Exercicios;