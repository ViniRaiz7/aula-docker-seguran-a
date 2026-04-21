const express = require("express");
const authMiddleware = require("../middleware/auth");
const { listarRecados, criarRecado } = require("../controllers/recadoController");

const router = express.Router();

router.get("/", authMiddleware, listarRecados);
router.post("/", authMiddleware, criarRecado);

module.exports = router;
