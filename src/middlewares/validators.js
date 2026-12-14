import {body,validationResult} from "express-validator"


const validateReq = (req,res,next)=>{
    const err = validationResult(req);
    if(!err.isEmpty()){
        return res.status(400).json({err:err.array()})
    }
    next()

}

export const validateSignup = [
        body("email")
        .notEmpty().withMessage("email is Required")
        .isEmail().withMessage("Invalid Email"),

        body("contact")
        .notEmpty().withMessage("Contact is Required")
        .matches(/^\d{10}$/).withMessage("contact must be 10 digs"),

        body("password")
        .notEmpty().withMessage("password is Required")
        .isLength({min:6}).withMessage("password should be min 6 char"),

        body("fullName")
        .notEmpty().withMessage("Name is Required")
        .isLength({min:3}).withMessage("Name should be atleast 3 chars"),

        

        validateReq
        

]
export const validateLogin = [
        body("email")
        .notEmpty().withMessage("email is Required")
        .isEmail().withMessage("Invalid Email"),

       
        body("password")
        .notEmpty().withMessage("password is Required")
        .isLength({min:6}).withMessage("password should be min 6 char"),
        

        validateReq
        

]




