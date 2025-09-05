import { buscarChefEspecifico,buscarTodosOsChefs,atualizarChef,cadastrarChef,deletarChef } from "../controllers/chefController.js";
import { Router } from "express";

const router = Router()

router.get("/",buscarTodosOsChefs)
router.post("/",cadastrarChef)
router.get("/:id",buscarChefEspecifico)
router.put("/:id",atualizarChef)
router.delete("/:id",deletarChef)

export default router