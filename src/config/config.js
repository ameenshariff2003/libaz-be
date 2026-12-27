import dotenv from 'dotenv'
dotenv.config()

if(!process.env.MONGODB){
    throw new Error("DB Uri not found in ENV")
}

if(!process.env.JWTSECRET){
    throw new Error(" JWT KEY not found in ENV")
}
if(!process.env.GOOGLE_CLIENT_ID){
    throw new Error("google cred missing from env");
    
}
if(!process.env.GOOGLE_CLIENT_SECRET){
    throw new Error("google cred missing from env");
    
}
if(!process.env.GOOGLE_REDIRECTURL){
    throw new Error("google redirect uri missing from env");
    
}
if(!process.env.CLIENTURI){
    throw new Error("google redirect uri missing from env");
    
}

export const config = { 
    MONGODB_URI : process.env.MONGODB,
    JWTSECRET:process.env.JWTSECRET,
    GOOGLE_CLIENT_ID:process.env.GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET:process.env.GOOGLE_CLIENT_SECRET,
    GOOGLE_REDIRECTURL:process.env.GOOGLE_REDIRECTURL,
    CLIENTURI:process.env.CLIENTURI

}