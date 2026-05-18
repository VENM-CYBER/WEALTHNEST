import Investment from "../models/Investment.js"

export const getNetWorth = async(req,res)=>{

 const investments = await Investment.find({
  userId:req.user.id
 })

 const total = investments.reduce(
  (sum,i)=>sum+i.amount,0
 )

 res.json({
  netWorth:total
 })

}