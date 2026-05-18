import express from "express"
import Investment from "../models/Investment.js"
import auth from "../middleware/authMiddleware.js"

const router = express.Router()

// Add investment
router.post("/add", auth, async (req,res)=>{

 const {type,amount,date} = req.body

 const investment = new Investment({
  userId:req.user.id,
  type,
  amount,
  date
 })

 await investment.save()

 res.json({message:"Investment added"})
})


// Get investments
router.get("/", auth, async (req,res)=>{

 const investments = await Investment.find({
  userId:req.user.id
 })

 res.json(investments)

})

export default router