
import User from "../models/user.model";
import jwt from 'jsonwebtoken'

async function createToken(user,res){

}

export const auth = {

    signup:async(req,res)=>{
try {
    const {fullName,contact,email,password} = req.body;
       const userPresent = await User.find({$or:[{email},{contact}]})
       if(userPresent){
       return res.status(409).json({msg:"User already Exists"})
       }
       await User.create({fullName,contact,email,password})
       .then(res.status(200).json({msg:"User created success"}))
} catch (error) {
    console.log(error)

    res.status(500).json({msg:error})
    
}
        



    },
    login : async(req,res)=>{
        const {email,password} = req.body;



    },
}