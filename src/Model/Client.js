import mongoose from "mongoose";

const ClientSchema = new mongoose.Schema({
    name: { 
        type: String, 
        required: true 
    },
    profession: { 
        type: String 
    },
    number: { 
        type: String, 
        required: true, 
        match: [/^[0-9]{10}$/, "Phone number must be exactly 10 digits"]
    },
    email: { 
        type: String, 
        required: true, 
        unique: true, 
        lowercase: true, 
        match: [/^\S+@gmail\.com$/, "Only Gmail addresses are allowed"]
    },
    budget: { 
        type: String 
    },
    location: { 
        type: String, 
        enum: ["Chennai", "Hyderabad", "Bangalore", "Mumbai"], 
        required: true 
    },
    purpose: { 
        type: String, 
        enum: ["Buy", "Build", "Buy & Build"], 
        required: true 
    },
    need: { 
        type: String, 
        enum: ["Apartment", "House", "Land"], 
        required: true 
    },
    status: { 
        type: String, 
        enum: ["Green", "Amber", "Red"], 
        default: "Amber" 
    },
    photo: { 
        type: String 
    },
    propertyImage: { 
        type: String 
    },
    expectation: { 
        type: String 
    }
}, { timestamps: true });

export const Client = mongoose.model("Client", ClientSchema);
