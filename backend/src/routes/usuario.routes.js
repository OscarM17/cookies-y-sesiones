import {Router} from "express";

import { 
    agregarUsuario,
    listarUsuarios,
    buscarUsuario,
    eliminarUsuario,
    cambiarContrasena,
    autenticar,
    obtenerUsuarioAutenticado,
    cerrarSesionCookie,
    obtenerSesion,
    cerrarSesion
} from "../controllers/usuario.controller.js";

//import { autenticarCookie } from "../middleware/autenticarCookie.js";
import { autenticarSesion } from "../middleware/autenticarSession.js";

const router = Router();

router.post("/autenticar", autenticar);
router.get("/autenticado", autenticarSesion, obtenerUsuarioAutenticado);
router.post("/cerrar-sesion", cerrarSesion);


router.get('/',listarUsuarios);
router.get('/:id',buscarUsuario);
router.post('/',agregarUsuario);
router.delete('/:id',eliminarUsuario);
router.patch('/',cambiarContrasena);
router.post('/autenticar',autenticar);


export default router;