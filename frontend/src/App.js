import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Historico from "./pages/Historico";
import Treinos from "./pages/Treinos";
import Exercicios from "./pages/Exercicios";
import Sobre from "./pages/Sobre";
import Navbar from "./components/Navbar";
import "./styles.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/treinos" element={<Treinos />} />
        <Route path="/exercicios" element={<Exercicios />} />
        <Route path="/sobre" element={<Sobre />} />
        <Route path="/historico" element={<Historico />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;