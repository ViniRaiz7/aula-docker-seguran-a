const pool = require("../config/db");

async function listarRecados(req, res) {
  try {
    const result = await pool.query(
      "SELECT id, texto, criado_em FROM recados WHERE user_id = $1 ORDER BY id ASC",
      [req.user.id]
    );
    return res.json(result.rows);
  } catch (error) {
    console.error("Erro ao listar recados:", error);
    return res.status(500).json({ erro: "Erro ao listar recados." });
  }
}

async function criarRecado(req, res) {
  const { texto } = req.body;

  if (!texto || texto.trim() === "") {
    return res.status(400).json({ erro: "O texto do recado é obrigatório." });
  }

  try {
    const result = await pool.query(
      "INSERT INTO recados (texto, user_id) VALUES ($1, $2) RETURNING id, texto, criado_em",
      [texto.trim(), req.user.id]
    );
    return res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("Erro ao criar recado:", error);
    return res.status(500).json({ erro: "Erro ao criar recado." });
  }
}

module.exports = {
  listarRecados,
  criarRecado,
};
