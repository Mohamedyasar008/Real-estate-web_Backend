import mongoose from "mongoose"

export const ConnectDB = async ()=>{
    try {
        await mongoose.connect(process.env.MONGO_URL)
        console.log("MONGODB connection is successful!!")
    } catch (error) {
       console.error("Connection to MONGODB is failed", error) 
       process.exit(1)   // exit with failure
    }
}