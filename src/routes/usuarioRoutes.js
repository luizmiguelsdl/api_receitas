import { registrarUsuario,atualizarUsuario,buscarUsuarioEspecifico,listarUsuarios } from "../controllers/usuarioController.js";
import { Router } from "express";

const router = Router()

router.post("/registro",registrarUsuario)
router.get("/:id",buscarUsuarioEspecifico)
router.put("/:id",atualizarUsuario)
router.get("/",listarUsuarios)

export default router;