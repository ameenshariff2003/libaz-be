import dotenv from 'dotenv'
dotenv.config()

if(!process.env.MONGODB){
    throw new Error("DB Uri not found in ENV")
}

if(!process.env.JWTSECRET){
    throw new Error(" JWT KEY not found in ENV")
}

export const config = {
    MONGODB_URI : process.env.MONGODB,
    JWTSECRET:process.env.JWTSECRET
}