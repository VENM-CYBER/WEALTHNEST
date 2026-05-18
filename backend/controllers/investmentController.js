import Investment from "../models/Investment.js"

export const addInvestment = async(req,res)=>{

 const {type,amount,date} = req.body

 const investment = new Investment({

  userId:req.user.id,
  type,
  amount,
  date

 })

 await investment.save()

 res.json("Investment added")

}

export const getInvestments = async(req,res)=>{

 const data = await Investment.find({

  userId:req.user.id

 })

 res.json(data)

}