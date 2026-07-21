import {Router} from "express";

import { calcularCobro } from "../controllers/parqueo.controller.js";
import { autenticarCookie } from "../middleware/autenticarCookie.js";
import { autenticarSesion } from "../middlewares/autenticarSesion.js";

const router = Router();

router.post('/calcular',autenticarCookie, calcularCobro);

export default router;