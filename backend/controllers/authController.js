import User from "../models/User.js"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"

export const signup = async(req,res)=>{

 const {name,email,password} = req.body

 const hashed = await bcrypt.hash(password,10)

 const user = new User({
  name,
  email,
  password:hashed
 })

 await user.save()

 res.json("User created")

}

export const login = async(req,res)=>{

 const {email,password} = req.body

 const user = await User.findOne({email})

 if(!user) return res.json("User not found")

 const match = await bcrypt.compare(password,user.password)

 if(!match) return res.json("Wrong password")

 const token = jwt.sign(
  {id:user._id},
  process.env.JWT_SECRET
 )

 res.json({token})

}