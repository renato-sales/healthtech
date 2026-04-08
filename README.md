# 🚀API HealthTech

## 📌Sobre o Projeto

A API **HealthTech** foi criada para auxiliar cuidadoras de idosos na organização de atendimentos e acompanhamento de pacientes.

A aplicação resolve o problema de informações descentralizadas, permitindo centralizar:

- Cadastro de pacientes
- Registro de atendimentos
- Acompanhamento de evolução clínica

Com isso, a cuidadora consegue acessar rapidamente o histórico e melhorar a qualidade e eficiência do atendimento.

## 🛠️Tecnologias utilizadas

- Node.js
- Express
- SQLite
- SQLite3
- Postman
- Nodemon

---

## 📦Instalação

`npm install`

---

## ▶️Como Executar

```bash
npm run dev
```

`http://localhost:3000`

[Clique Aqui](http://localhost:3000)

---

## 🗄️Banco de Dados

O banco de dados é criado automaticamente ao iniciar o projeto.

```
database.db
```

## 🧾Tabelas

### 👤 Pacientes

| Campo            | Descrição              |
| ---------------- | ---------------------- |
| id               | Idenficador único      |
| nome             | Nome do paciente       |
| idade            | Idade do paciente      |
| condicao_saude   | Condição de saúde      |
| nivel_autonomia  | Nível de autonomia     |
| contato_familiar | Contato do responsável |

### 📅 Atendimentos

| Campo       | Descrição              |
| ----------- | ---------------------- |
| id          | Identificador único    |
| paciente_id | ID do paciente         |
| data        | Data do atendimento    |
| hora        | Hora                   |
| descricao   | Atividades realizadas  |
| observacoes | Observações adicionais |

### 📝 Evoluções

| Campo       | Descrição            |
| ----------- | -------------------- |
| id          | Identificador único  |
| paciente_id | ID do paciente       |
| data        | Data do registro     |
| registro    | Evolução do paciente |

---

## 🔗Endpoints

### Rota Inicial

```http
GET /
```

Retorna uma página HTML simples com informações da API.

---

### 👤 Pacientes

### Rota para listar todos os pacientes

```http
GET /pacientes
```

### Rota para listar um único paciente

```http
GET /pacientes/:id
```

Ex: /pacientes/1

### Rota para criar um paciente

```http
POST /pacientes
```

### Body (JSON)

```json
{
  "nome": "Maria Silva",
  "idade": 78,
  "condicao_saude": "Alzheimer",
  "nivel_autonomia": "Baixo",
  "contato_familiar": "Filha - 81999999999"
}
```

### Rota para atualizar um paciente

```http
PUT /pacientes:id
```

### Body (JSON)

```json
{
  "nome": "Maria Silva",
  "idade": 79,
  "condicao_saude": "Alzheimer",
  "nivel_autonomia": "Médio",
  "contato_familiar": "Filha - 81999999999"
}
```

### Rota para deletar um paciente

```http
DELETE /pacientes:id
```

### 📅 Atendimentos

### Rota para listar todos os atendimentos

```http
GET /atendimentos
```

### Rota para criar um atendimento

```http
POST /atendimentos
```

### Body (JSON)

```json
{
  "paciente_id": 1,
  "data": "2026-04-07",
  "hora": "14:00",
  "descricao": "Banho e alimentação",
  "observacoes": "Paciente tranquila"
}
```

### Rota para listar atendimentos por paciente

```http
GET /pacientes/:id/atendimentos
```

### 📝 Evoluções

### Rota para listar todas as evoluções

```http
GET /evolucoes
```

### Rota para criar evolução

```http
POST /evolucoes
```

### Body (JSON)

```json
{
  "paciente_id": 1,
  "data": "2026-04-07",
  "registro": "Paciente apresentou melhora no humor"
}
```

### Rota para listar evoluções por paciente

```http
GET /pacientes/:id/evolucoes
```

---

## 🔐 Segurança

A API utiliza `?` nas queries SQL:

```sql
WHERE id = ?
```

Isso evita o SQL Injection

---

## 📚Conceitos

- CRUD (Create, Read, Update e Delete)
- API REST
- Rotas com Express
- Métodos HTTP

---

## 🎯 Decisões do Projeto

- Utilização de SQLite pela simplicidade e facilidade de uso
- Separação entre pacientes, atendimentos e evoluções para melhor organização
- Uso de função assíncrona para conexão com o banco
- Estrutura simples para facilitar manutenção e entendimento

## 👩‍💻Projeto Educacional

Este projeto foi desenvolvido para fins de aprendizado em back-end com Node.js, simulando um cenário real de uma cuidadora de idosos que precisa organizar suas atividades.
