import { Router } from "express";
import { favoritaEspecifica,buscarReceitasFavoritas,removerFavorita,adicionarFavorita} from "../controllers/favoritasController.js";
import { autenticar } from "../middleware/autenticacaoMiddleware.js";

const router = Router()

router.post("/",autenticar,adicionarFavorita)
router.delete("/:id",autenticar,removerFavorita)
router.get("/",autenticar,buscarReceitasFavoritas)
router.get("/:id",autenticar,favoritaEspecifica)

export default router;