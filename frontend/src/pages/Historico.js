import { useEffect, useState } from "react";

function Historico() {
  const [historico, setHistorico] = useState([]);

  useEffect(() => {
    const dados = JSON.parse(localStorage.getItem("historico")) || [];
    setHistorico(dados);
  }, []);

  return (
    <div className="container">
      <h1>Histórico de Treinos</h1>

      {historico.length === 0 && <p>Nenhum treino salvo</p>}

      {historico.map((h, i) => (
        <div className="card" key={i}>
          <h3>Treino {i + 1}</h3>
          <p>📅 Data: {h.data}</p>
          <p>✔ Feitos: {h.feitos}</p>
          <p>📊 Total: {h.total}</p>
          <p>
            🔥 {h.total === 0 ? 0 : Math.round((h.feitos / h.total) * 100)}%
          </p>
        </div>
      ))}
    </div>
  );
}

export default Historico;