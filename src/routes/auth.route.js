import { Router } from "express";
import { validateSignup } from "../middlewares/validators.js";
import auth from "../controller/auth.ctrl.js";

const router = Router()

router.post('/signup',validateSignup,auth.signup)

export default router;