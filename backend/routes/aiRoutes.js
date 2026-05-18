import express from "express"
import auth from "../middleware/authMiddleware.js"
import { portfolioAnalysis } from "../controllers/aiController.js"

const router = express.Router()

router.get("/analysis", auth, portfolioAnalysis)

export default router