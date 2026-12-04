import mongoose from "mongoose"
import {config} from '../config/config.js'


    
    export const db = async()=>{
        try {
            await mongoose.connect(config.MONGODB_URI)
            .then(()=>{
                console.log("db Connect Success")
            })
        } catch (error) {
            console.log("Somthing went Wrong while Connecting DB "+error)
            throw error
        }


} 