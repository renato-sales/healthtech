const sqlite3 = require("sqlite3");
const { open } = require("sqlite");

const criarBanco = async () => {
  const db = await open({
    filename: "./database.db",
    driver: sqlite3.Database,
  });

  await db.exec(`
    CREATE TABLE IF NOT EXISTS pacientes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT,
      idade INTEGER,
      condicao_saude TEXT,
      nivel_autonomia TEXT,
      contato_familiar TEXT
    )
  `);

  await db.exec(`
    CREATE TABLE IF NOT EXISTS atendimentos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      paciente_id INTEGER,
      data TEXT,
      hora TEXT,
      descricao TEXT,
      observacoes TEXT,
      FOREIGN KEY (paciente_id) REFERENCES pacientes(id)
    )
  `);

  await db.exec(`
    CREATE TABLE IF NOT EXISTS evolucoes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      paciente_id INTEGER,
      data TEXT,
      registro TEXT,
      FOREIGN KEY (paciente_id) REFERENCES pacientes(id)
    )
  `);

  console.log("Banco HealthTech configurado com sucesso!");

  const checagem = await db.get(`SELECT COUNT(*) AS total FROM pacientes`);

  if (checagem.total === 0) {
    await db.exec(`
      INSERT INTO pacientes (nome, idade, condicao_saude, nivel_autonomia, contato_familiar) VALUES
      ("Maria Silva", 78, "Alzheimer", "Baixo", "Filha - 81999999999"),
      ("João Souza", 82, "Hipertensão", "Médio", "Filho - 81988888888")
    `);

    await db.exec(`
      INSERT INTO atendimentos (paciente_id, data, hora, descricao, observacoes) VALUES
      (1, "2026-04-07", "14:00", "Banho e alimentação", "Paciente calma"),
      (2, "2026-04-07", "16:00", "Administração de remédio", "Pressão controlada")
    `);

    await db.exec(`
      INSERT INTO evolucoes (paciente_id, data, registro) VALUES
      (1, "2026-04-07", "Paciente apresentou melhora no humor"),
      (2, "2026-04-07", "Sem alterações significativas")
    `);

    console.log("Dados inseridos na tabela!");
  } else {
    console.log(`Banco já possui ${checagem.total} pacientes`);
  }

  const pacientes = await db.all(`SELECT * FROM pacientes`);
  console.table(pacientes);

  const atendimentosPaciente1 = await db.all(`
    SELECT * FROM atendimentos WHERE paciente_id = 1
  `);
  console.table(atendimentosPaciente1);

  await db.run(`
    UPDATE pacientes
    SET nivel_autonomia = "Médio"
    WHERE id = 1
  `);

  console.log("Paciente atualizado");

  await db.run(`
    DELETE FROM evolucoes WHERE id = 2
  `);

  console.log("Registro de evolução removido");

  const relatorioFinal = await db.all(`SELECT * FROM pacientes`);
  console.table(relatorioFinal);

  return db;
};

module.exports = { criarBanco };
