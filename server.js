const express = require("express");
const { criarBanco } = require("./database");

const cors = require("cors");

const app = express();

app.use(cors());

app.use(express.json());

app.get("/", (req, res) => {
  res.send(`
    <body>
      <h1> HealthTech </h1>
      <h2> Gestão de Cuidados de Idosos </h2>
      <p> /pacientes → Lista de pacientes </p> 
      <p> /atendimentos → Lista de atendimentos </p> 
      <p> /evolucoes → Lista de evoluções </p> 
    </body>
  `);
});

app.get("/pacientes", async (req, res) => {
  const db = await criarBanco();

  const pacientes = await db.all(`SELECT * FROM pacientes`);

  res.json(pacientes);
});

app.get("/pacientes/:id", async (req, res) => {
  const { id } = req.params;

  const db = await criarBanco();

  const paciente = await db.get(`SELECT * FROM pacientes WHERE id = ?`, [id]);

  res.json(paciente);
});

//Rota POST - Novos Registros  /Endpoints

app.post("/pacientes", async (req, res) => {
  const { nome, idade, condicao_saude, nivel_autonomia, contato_familiar } =
    req.body;

  const db = await criarBanco();

  await db.run(
    `INSERT INTO pacientes (nome, idade, condicao_saude, nivel_autonomia, contato_familiar)
     VALUES (?, ?, ?, ?, ?)`,
    [nome, idade, condicao_saude, nivel_autonomia, contato_familiar],
  );

  res.send(`Paciente ${nome} cadastrado com sucesso`);
});

app.put("/pacientes/:id", async (req, res) => {
  const { id } = req.params;
  const { nome, idade, condicao_saude, nivel_autonomia, contato_familiar } =
    req.body;

  const db = await criarBanco();

  await db.run(
    `UPDATE pacientes 
     SET nome = ?, idade = ?, condicao_saude = ?, nivel_autonomia = ?, contato_familiar = ?
     WHERE id = ?`,
    [nome, idade, condicao_saude, nivel_autonomia, contato_familiar, id],
  );

  res.send(`Paciente ${id} atualizado com sucesso`);
});

app.delete("/pacientes/:id", async (req, res) => {
  const { id } = req.params;

  const db = await criarBanco();

  await db.run(`DELETE FROM pacientes WHERE id = ?`, [id]);

  res.send(`Paciente ${id} removido com sucesso`);
});

app.get("/atendimentos", async (req, res) => {
  const db = await criarBanco();

  const lista = await db.all(`SELECT * FROM atendimentos`);

  res.json(lista);
});

app.post("/atendimentos", async (req, res) => {
  const { paciente_id, data, hora, descricao, observacoes } = req.body;

  const db = await criarBanco();

  await db.run(
    `INSERT INTO atendimentos (paciente_id, data, hora, descricao, observacoes)
     VALUES (?, ?, ?, ?, ?)`,
    [paciente_id, data, hora, descricao, observacoes],
  );

  res.send(`Atendimento registrado com sucesso`);
});

app.get("/pacientes/:id/atendimentos", async (req, res) => {
  const { id } = req.params;

  const db = await criarBanco();

  const lista = await db.all(
    `SELECT * FROM atendimentos WHERE paciente_id = ?`,
    [id],
  );

  res.json(lista);
});

app.get("/evolucoes", async (req, res) => {
  const db = await criarBanco();

  const lista = await db.all(`SELECT * FROM evolucoes`);

  res.json(lista);
});

app.post("/evolucoes", async (req, res) => {
  const { paciente_id, data, registro } = req.body;

  const db = await criarBanco();

  await db.run(
    `INSERT INTO evolucoes (paciente_id, data, registro)
     VALUES (?, ?, ?)`,
    [paciente_id, data, registro],
  );

  res.send(`Evolução registrada com sucesso`);
});

app.get("/pacientes/:id/evolucoes", async (req, res) => {
  const { id } = req.params;

  const db = await criarBanco();

  const lista = await db.all(`SELECT * FROM evolucoes WHERE paciente_id = ?`, [
    id,
  ]);

  res.json(lista);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
