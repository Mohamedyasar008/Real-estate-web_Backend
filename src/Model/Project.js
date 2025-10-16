import mongoose from "mongoose"

const ProjectSchema = new mongoose.Schema({
    title : { 
        type : String,
        required : true
    },

    description : {
        type : String,
        required : true
    },

    status : {
        type : String,
        enum : ["Upcoming", "In progress", "Completed"],
        default : "Upcoming"
    },

    projectimage : [{
        type : String
    }],

    client : { type : mongoose.Schema.Types.ObjectId,
                ref : "Client",
                required : true }
    
    },{timestamps : true})

export const Project = mongoose.model("Project", ProjectSchema)