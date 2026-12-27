import { Router } from "express";
import { validateLogin, validateSignup } from "../middlewares/validators.js";
import auth from "../controller/auth.ctrl.js";
import passport from "passport";

const router = Router()

router.post('/signup',validateSignup,auth.signup)
router.post('/login',validateLogin,auth.login)


router.get('/google',passport.authenticate("google",{scope:["profile","email"]}))
router.get("/google/callback",passport.authenticate("google",{session:false}),auth.googleAuth)

export default router;