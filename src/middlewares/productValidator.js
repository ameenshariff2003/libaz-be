import {body,validationResult} from "express-validator"

function validateProductReq(req,res,next){
    const errors = validationResult(req);

    if(!errors.isEmpty){
        return res.status(400).json({msg:"validatio error",errors:errors.array()})
    }
    next();
}

export const createProductValidator = [
    body("title").notEmpty().withMessage("title is required"),
        body("desciption").notEmpty().withMessage("description is required"),
    body("priceAmount").notEmpty().isNumeric().withMessage("priceAmount is required"),
    body("priceCurrency").notEmpty().withMessage("priceCurrency is required"),

    validateProductReq

]