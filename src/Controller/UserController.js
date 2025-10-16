import express from "express"
import { User } from "../Model/user.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

export const RegisterUser = async (req,res) =>{
    try {

        const { username, email, password} =req.body
        const ExistingUser = await User.findOne({ email })

        if(ExistingUser){
            return res.status(400).json({message : "User already exists"})
        }

            const HashedPassword = await bcrypt.hash(password, 10)
            const user = new User ({ username, email, password : HashedPassword })
            const Saveduser = await user.save()
            res.status(201).json({message: "User registered successfully", user : Saveduser})

    } catch (error) {
        console.error("Register error", error)
        res.status(500).json({message : "There is an internal error"})
    }
}

export const LoginUser = async (req,res) => {
    try {

        const { email, password } = req.body
        const user = await User.findOne({ email })

            if(!user){
                return res.status(400).json({message : "Invalid credentials"})
            }

            const isMatch = await bcrypt.compare(password, user.password)

            if(!isMatch){
                res.status(400).json({ message : "Invalid credentials"})
            }
            
            // ✅ Generate JWT
        const token = jwt.sign(
            { id: user._id, email: user.email, role: user.role },
            process.env.JWT_SECRET_KEY,
            { expiresIn: "1h" }
        )

            res.status(200).json({message : "Login Successful", token})
    } catch (error) {
        console.error("Login error", error)
        res.status(500).json({message : "There is an internal error"})        
    }
}