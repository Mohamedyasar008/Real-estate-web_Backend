import express from "express"
import { LoginUser, RegisterUser } from "../Controller/UserController.js"
import { TokenVerify } from "../Middleware/TokenVerify.js"

const router = express.Router()

router.post("/register", RegisterUser)

router.post("/login", LoginUser)

router.get("/profile", TokenVerify, (req,res)=>{
    res.status(200).json({ message : "Welcome to your Profile", user : req.user })
} )

export default router