import express from "express"
import { db } from "./config/database.js";
import morganLogger from "morgan"
import cookieParser from "cookie-parser";
import router from "./routes/auth.route.js";
import cors from "cors"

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

app.use("/api",router)



export default app