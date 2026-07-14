import { useEffect, useState } from "react";

function Treinos() {
  const [treino, setTreino] = useState([]);
  const [carregado, setCarregado] = useState(false);

  // 🔥 carregar treino
  useEffect(() => {
    const salvo = localStorage.getItem("treino");

    if (salvo) {
      const dados = JSON.parse(salvo).map(ex => ({
        ...ex,
        feito: ex.feito || false
      }));
      setTreino(dados);
    }

    setCarregado(true);
  }, []);

  // 🔥 salvar automaticamente
  useEffect(() => {
    if (carregado) {
      localStorage.setItem("treino", JSON.stringify(treino));
    }
  }, [treino, carregado]);

  // 🔥 remover exercício (com confirmação)
  const removerExercicio = (index) => {
    if (window.confirm("Deseja remover este exercício?")) {
      const novo = treino.filter((_, i) => i !== index);
      setTreino(novo);
    }
  };

  // 🔥 marcar como feito
  const toggleFeito = (index) => {
    const novo = [...treino];
    novo[index].feito = !novo[index].feito;
    setTreino(novo);
  };

  // 🔥 salvar histórico
  const finalizarTreino = () => {
    const historico = JSON.parse(localStorage.getItem("historico")) || [];

    const novoRegistro = {
      data: new Date().toLocaleDateString(),
      total: treino.length,
      feitos: treino.filter(ex => ex.feito).length
    };

    historico.push(novoRegistro);

    localStorage.setItem("historico", JSON.stringify(historico));

    alert("Treino salvo no histórico!");
  };

  // 🔥 progresso
  const feitos = treino.filter(ex => ex.feito).length;
  const total = treino.length;
  const porcentagem = total === 0 ? 0 : Math.round((feitos / total) * 100);

  return (
    <div className="container">
      <h1>Meu Treino</h1>

      {/* 🔥 barra */}
      <div className="progress-container">
        <div
          className="progress-bar"
          style={{ width: `${porcentagem}%` }}
        ></div>
      </div>

      <p>{porcentagem}% concluído</p>

      {/* 🔥 botão histórico */}
      {treino.length > 0 && (
        <button onClick={finalizarTreino}>
          💾 Salvar treino
        </button>
      )}

      {treino.length === 0 && <p>Nenhum exercício salvo</p>}

      {treino.map((ex, i) => (
        <div className="card" key={i}>

          {/* 🖼️ imagem */}
          <img
            src={ex.imagem}
            alt={ex.nome}
            style={{ width: "100%", borderRadius: "8px" }}
          />

          <h3>{ex.nome}</h3>

          <button onClick={() => toggleFeito(i)}>
            {ex.feito ? "✅ Concluído" : "Marcar como feito"}
          </button>

          <button onClick={() => removerExercicio(i)}>
            ❌ Remover
          </button>
        </div>
      ))}
    </div>
  );
}

export default Treinos;