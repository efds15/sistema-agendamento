import { Router } from "express";
import professorController from "./controllers/professorController.js";
import cadastroturmaController from "./controllers/cadastroturmaController.js"; 
import cadastroaulaController from "./controllers/cadastroaulaController.js"; // importa o controller de aula

const router = Router();

// Rotas de professor
router.post("/professor/cadastro", professorController.cadastrar);
router.get("/professor/listar", professorController.listar);
router.put("/professor/atualizar/:id", professorController.atualizar);
router.delete("/professor/deletar/:id", professorController.excluir);

// Rotas de cadastro de turma
router.post("/turma/cadastro", cadastroturmaController.cadastrar);
router.get("/turma/listar", cadastroturmaController.listar);
router.put("/turma/atualizar/:id", cadastroturmaController.atualizar);
router.delete("/turma/deletar/:id", cadastroturmaController.excluir);

// Rotas de cadastro de aula
router.post("/aula/cadastro", cadastroaulaController.cadastrar);
router.get("/aula/listar", cadastroaulaController.listar);
router.put("/aula/atualizar/:id", cadastroaulaController.atualizar);
router.delete("/aula/deletar/:id", cadastroaulaController.excluir);

export default router
