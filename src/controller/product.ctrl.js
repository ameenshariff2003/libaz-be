import productModel from "../models/product.model.js";
import { uploadImg } from "../services/storage.service.js";


 
 const product = {
    createProduct:async(req,res)=>{
        const {title,description,priceAmount,priceCurrency}=req.body;

        const seller = req.user;

        const images = await Promise.all(req.files.map(async (file)=>{
            return await uploadImg({
                buffer:file.buffer,
                fileName:file.originalname
            })
        }))

        const product = await productModel.create({
            title,
            description,
            price:{
                amount:priceAmount,
                currency : priceCurrency||"INR"
            },
            images,
            seller:seller._id

        })

        res.status(201).json({
            msg:"Product created success",
            success:true,
            product
        })
        

    },
}

export default product