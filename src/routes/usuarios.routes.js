import { Router } from "express";
import { crearUsuario, loginUsuario, obtenerUsuarios } from "../controllers/usuarios.controllers.js";

const router = Router();

router.route("/usuarios").get(obtenerUsuarios);
router.route("/registro").post(crearUsuario);
router.route("/login").post(loginUsuario);

export default router;