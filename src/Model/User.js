import mongoose from "mongoose";

const UserSchema = new mongoose.Schema ({
    username :{
        type : String,
        required : true,
        trim : true
    },
    email :{
        type : String,
        required : true,
        trim : true,
        unique : true,
        lowercase : true
    },
    password :{
        type : String,
        required : true
    },
    profileimg :{
        type : String
    },
    role :{
        type : String,
        enum :["admin", "client"],
        default : "client"
    }
},{timestamps : true})

export const User = mongoose.model("User", UserSchema)