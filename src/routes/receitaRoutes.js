import {cadastrarReceita,listarTodasAsReceitas,atualizarReceita,buscarReceitaEspecifica,deletarReceita} from "../controllers/receitaController.js"
import { Router } from "express"

const router = Router()

router.post("/",cadastrarReceita)
router.get("/",listarTodasAsReceitas)
router.get("/:id",buscarReceitaEspecifica)
router.put("/:id",atualizarReceita)
router.delete("/:id",deletarReceita)

export default router;