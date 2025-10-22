import { Router } from "express";
import { crearProducto, editarProducto, eliminarProducto, obtenerProductoPorId, obtenerProductos } from "../controllers/productos.controllers.js";

const router = Router();

router.route("/productos").get(obtenerProductos).post(crearProducto);
router.route("/productos/:id").get(obtenerProductoPorId).delete(eliminarProducto).put(editarProducto)

export default router;
