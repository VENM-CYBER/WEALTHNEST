import express from "express"
import auth from "../middleware/authMiddleware.js"
import {getNetWorth} from "../controllers/financeController.js"

const router = express.Router()

router.get("/networth",auth,getNetWorth)

export default router