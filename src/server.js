import express from "express"
import { ConnectDB } from "./Config/DB.js"
import UserRoutes from "./Route/UserRoutes.js"
import ClientRoutes from "./Route/ClientRoutes.js"
import ProjectRoutes from "./Route/ProjectRoutes.js"
import dotenv from "dotenv"
import { Ratelimiter } from "./Middleware/Ratelimiting.js"

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5100


app.use(express.json())

app.use(Ratelimiter)

app.use("/auth", UserRoutes)
app.use("/clients", ClientRoutes)
app.use("/projects", ProjectRoutes)

app.get("/", (req, res) => {
    console.log("You've Visited the Backend Site..")
    res.send("✅ Server is working") 
})

ConnectDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Backend is Working on PORT ${PORT} ...`)
        })
    })
    .catch((error) => {
        console.error("Failed to connect to the database:", error)
    })
