import {cadastrarReceita,listarTodasAsReceitas,atualizarReceita,buscarReceitaEspecifica,deletarReceita,cadastrarCapaReceita,buscarCapaReceita,deletarCapaReceita} from "../controllers/receitaController.js"
import { Router } from "express"

//middlewares
import { imageUpload } from "../middleware/imageUpload.js"

const router = Router()

router.post("/",cadastrarReceita)
router.get("/",listarTodasAsReceitas)
router.get("/:id",buscarReceitaEspecifica)
router.put("/:id",atualizarReceita)
router.delete("/:id",deletarReceita)

//rotas para imagens 
router.post("/:id/imagem",imageUpload.single("receita") ,cadastrarCapaReceita)
router.get("/uploads/receitas/:filename",buscarCapaReceita)
router.delete("/:id/imagem",imageUpload.single("receita"), deletarCapaReceita)

export default router;