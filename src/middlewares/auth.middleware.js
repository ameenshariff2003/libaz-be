import jwt, { decode } from "jsonwebtoken"
import { config } from "../config/config.js"
import User from "../models/user.model.js"

export const authenticateSeller = async(req,res,next)=>{
    const token = req.cookies.token

    if(!token){
        return res.status(401).json({msg:"Unauthorized"})
    }

    try {
        const decoded = jwt.verify(token,config.JWTSECRET)

        const user = await User.findById(
            decoded.id
        )

        if(!user){
            return res.status(401).json({msg:"Unauthorized"})
        }
        if(user.role !== "seller"){
            return res.status(403).json({msg:"forbidden"})
        }

        req.user = user

        next()

        
    } catch (error) {
        console.log(error)

        return res.status(401).json({msg:"unauthorized"})
        
    }

    
}