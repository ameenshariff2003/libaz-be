import express from "express"
import { db } from "./config/database.js";
import morganLogger from "morgan"
import cookieParser from "cookie-parser";
import router from "./routes/auth.route.js";
import cors from "cors"
import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import { config } from "./config/config.js";
import productRouter from "./routes/product.route.js";

const app = express();

app.use(morganLogger("dev"))
app.use(cors({
    origin:process.env.CLIENTURI,
    methods:["GET","POST","PUT","DELETE"],
    credentials:true
}))
app.use(express.json());
app.use(express.urlencoded({extended:true}))
app.use(cookieParser())


db()

app.use(passport.initialize());

passport.use(new GoogleStrategy({
    clientID:config.GOOGLE_CLIENT_ID,
    clientSecret:config.GOOGLE_CLIENT_SECRET,
    callbackURL:"/api/auth/google/callback"
},(accessToken,refreshToken,profile,done)=>{
    return done(null,profile)
}))

app.use("/api/auth",router)
app.use("/api/product",productRouter)



export default app