
import { config } from "../config/config.js";
import User from "../models/user.model.js";
import jwt from 'jsonwebtoken'

async function createToken(user, res, message) {
    const token = jwt.sign({
        id: user._id,
        role:user.role

    },
        config.JWTSECRET,
        {
            expiresIn: "7d"
        })

    res.cookie("token", token)

    res.status(200).json({
        message,
        success: true,
        user: {
            id: user._id,
            email: user.email,
            contact: user.contact,
            fullName: user.fullName,
            role: user.role

        }
    })


}

const auth = {
    signup: async (req, res) => {
        try {
            const { fullName, contact, email, password,isSeller } = req.body;
            const userPresent = await User.findOne({ $or: [{ email }, { contact }] })
            if (userPresent) {
                return res.status(409).json({ msg: "User already Exists" })
            }
            const user = await User.create({ 
                fullName, 
                contact, 
                email, 
                password,
                role:isSeller?"seller":"buyer"

             })

            createToken(user, res, "User Created successfully")

        } catch (error) {
            console.log(error)

            res.status(500).json({ msg: error })

        }




    },
    login: async (req, res) => {
        const { email, password } = req.body;

        const user = await User.findOne({email})

        if(!user){
            return res.status(400).json("Invalid email or Password")
        }

        const isValidPassword = await user.comparePassword(password)

         if(!isValidPassword){
            return res.status(400).json("Invalid Email or password")
        }

        createToken(user,res,"user Loggedin Success")



    },
    googleAuth:async(req,res)=>{
       const {id,displayName,emails,photos} = req.user;
       const email = emails[0].value;
       const profilepic = photos[0].value;

       let user = await User.findOne({
        email
       })

       if(!user){
       user = await User.create({
        email,
        googleId:id,
        fullName:displayName
       })
       }

       const token = jwt.sign(
       { 
        id:user._id,
        role:user.role,
    },
        config.JWTSECRET,
        {expiresIn:'7d'}
    )
    res.cookie("token",token)

    res.redirect(config.CLIENTURI)
    }
}

export default auth;