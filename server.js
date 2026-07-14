const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API rodando 🚀");
});

app.listen(5000, () => {
  console.log("Servidor rodando na porta 5000");
});



let disciplinas = [];

app.get("/disciplinas", (req, res) => {
  res.json(disciplinas);
});

app.post("/disciplinas", (req, res) => {
  const { nome } = req.body;

  const nova = {
    id: Date.now(),
    nome,
    status: "pendente"
  };

  disciplinas.push(nova);
  res.json(nova);
});