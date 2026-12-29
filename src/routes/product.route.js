import express from "express"
import { authenticateSeller } from "../middlewares/auth.middleware.js";
import multer from "multer"
import product from "../controller/product.ctrl.js";
import { createProductValidator } from "../middlewares/productValidator.js";

const upload = multer({
    storage:multer.memoryStorage(),
    limits:{
        fileSize:5*1024*1024,
    }
})

const productRouter = express.Router()

productRouter.get("/seller",authenticateSeller,product.getSellerProduct)
productRouter.post("/",authenticateSeller,createProductValidator,upload.array("images",7),product.createProduct)

export default productRouter;

