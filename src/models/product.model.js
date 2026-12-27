import mongoose from "mongoose";
import userModel from "./user.model.js";

const productSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true,
    },
    description:{
        type:String,
        required:true,
    },
    seller:{
        type:mongoose.Schema.Types.ObjectId,
        ref:userModel,
        required:true
        
    },
    price:{
        amount:{
            type:Number,
            required:true,
        },
        currency:{
            type:String,
            enum:["INR"],
            required:true,
            default:"INR"
        }
    },
    images:[
        {
            url:{
                required:true,
                type:String
            }
            // ,
            // alt:{
            //     required:true,
            //     type:String
            // }
        }
    ]
},
{timestamps:true},

)

const productModel = mongoose.model("Product",productSchema)

export default productModel;