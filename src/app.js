import express from "express"
import { db } from "./config/database.js";
import morganLogger from "morgan"
import cookieParser from "cookie-parser";

const app = express();

app.use(morganLogger("dev"))
app.use(express.json());
app.use(express.urlencoded({extended:true}))
app.use(cookieParser())


db()




export default app