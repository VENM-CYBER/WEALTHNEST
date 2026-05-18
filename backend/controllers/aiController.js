import Investment from "../models/Investment.js"

export const portfolioAnalysis = async(req,res)=>{

 const investments = await Investment.find({
  userId:req.user.id
 })

 const total = investments.reduce((s,i)=>s+i.amount,0)

 const stocks = investments
 .filter(i=>i.type==="Stocks")
 .reduce((s,i)=>s+i.amount,0)

 const stockPercent = total ? (stocks/total)*100 : 0

 let advice="Balanced portfolio"

 if(stockPercent>60)
 advice="High stock exposure"

 if(stockPercent<20)
 advice="Portfolio conservative"

 res.json({
  total,
  stockPercent,
  advice
 })

}