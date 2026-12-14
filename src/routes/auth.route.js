import { Router } from "express";
import { validateLogin, validateSignup } from "../middlewares/validators.js";
import auth from "../controller/auth.ctrl.js";

const router = Router()

router.post('/signup',validateSignup,auth.signup)
router.post('/login',validateLogin,auth.login)

export default router;