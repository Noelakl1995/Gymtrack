import { Link } from "react-router-dom";
import { FaHome, FaDumbbell, FaList, FaUser, FaHistory } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>💪 GymTrack</h2>

      <div>
        <Link to="/">
          <FaHome /> Home
        </Link>

        <Link to="/treinos">
          <FaDumbbell /> Treinos
        </Link>

        <Link to="/exercicios">
          <FaList /> Exercícios
        </Link>

        {/* 🔥 NOVO */}
        <Link to="/historico">
          <FaHistory /> Histórico
        </Link>

        <Link to="/sobre">
          <FaUser /> Sobre
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;