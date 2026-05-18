import express from "express"
import cors from "cors"
import dotenv from "dotenv"

import connectDB from "./config/db.js"

import authRoutes from "./routes/auth.js"
import investmentRoutes from "./routes/investments.js"
import financeRoutes from "./routes/financeRoutes.js"
import aiRoutes from "./routes/aiRoutes.js"

dotenv.config()

connectDB()

const app = express()

app.use(cors())
app.use(express.json())

app.use("/auth",authRoutes)
app.use("/investments",investmentRoutes)
app.use("/finance",financeRoutes)
app.use("/ai",aiRoutes)

app.listen(5000,()=>{

 console.log("Server running on port 5000")

})