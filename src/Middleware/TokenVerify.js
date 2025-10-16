import express from "express"
import jwt from "jsonwebtoken"
import dotenv from "dotenv"

dotenv.config()

export const TokenVerify = (req, res, next) =>{

    const token = req.header("Authorization")?.split(" ")[1]

    if(!token){
        return res.status(400).json({ message : "No token, Authorization denied"})
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY)
        req.user = decoded
        next()
    } catch (error) {
        res.status(500).json({ message : "Invalid Token"})
    }
} 