import { Router } from "express";
import TarefaController from "../controllers/TarefaController.js";
import { validarTarefa } from "../middlewares/validarTarefa.js";

const router = Router();

router.get("/", TarefaController.listar);
router.get("/:id", TarefaController.buscar);
router.post("/", validarTarefa, TarefaController.criar);
router.put("/:id", validarTarefa, TarefaController.atualizar);
router.patch("/:id/status", validarTarefa, TarefaController.atualizarStatus);
router.delete("/:id", TarefaController.deletar);

export default router;