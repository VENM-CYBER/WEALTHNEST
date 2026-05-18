import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import { motion } from "framer-motion"

export default function Login(){

 const navigate = useNavigate()

 const [email,setEmail] = useState("")
 const [password,setPassword] = useState("")
 const [showPassword,setShowPassword] = useState(false)
 const [loading,setLoading] = useState(false)
 const [error,setError] = useState("")

 const login = async()=>{

  if(!email || !password){
   setError("Please fill all fields")
   return
  }

  try{

   setLoading(true)
   setError("")

   const res = await axios.post(
    "http://localhost:5000/auth/login",
    {email,password}
   )

   localStorage.setItem("token",res.data.token)

   navigate("/dashboard")

  }catch(err){

   setError(err.response?.data || "Login failed")

  }finally{
   setLoading(false)
  }

 }

 return(

 <div style={styles.container}>

  <div style={styles.bg}></div>

  <motion.div
   style={styles.card}
   whileHover={{
    rotateX:5,
    rotateY:-5,
    scale:1.02
   }}
   transition={{type:"spring",stiffness:200}}
  >

   <h1 style={styles.logo}>WealthNest</h1>

   <p style={styles.tag}>
    AI Powered Investment Tracker
   </p>

   {error && <p style={styles.error}>{error}</p>}

   <input
    style={styles.input}
    placeholder="Email"
    value={email}
    onChange={e=>setEmail(e.target.value)}
   />

   <div style={styles.passwordBox}>

    <input
     style={styles.input}
     type={showPassword ? "text":"password"}
     placeholder="Password"
     value={password}
     onChange={e=>setPassword(e.target.value)}
    />

    <span
     style={styles.show}
     onClick={()=>setShowPassword(!showPassword)}
    >
     {showPassword ? "Hide":"Show"}
    </span>

   </div>

   <motion.button
    style={styles.button}
    onClick={login}
    whileHover={{
     scale:1.05
    }}
    whileTap={{
     scale:0.95
    }}
   >

   {loading ? "Logging in..." : "Login"}

   </motion.button>

   <p style={styles.signup}>
    Don't have an account?

    <span
     style={styles.link}
     onClick={()=>navigate("/signup")}
    >
     Signup
    </span>

   </p>

  </motion.div>

 </div>

 )

}

const styles = {

 container:{
  height:"100vh",
  display:"flex",
  justifyContent:"center",
  alignItems:"center",
  background:"#020617",
  overflow:"hidden",
  position:"relative",
  fontFamily:"sans-serif"
 },

 bg:{
  position:"absolute",
  width:"100%",
  height:"100%",
  background:"radial-gradient(circle at 20% 20%,#4f46e5,transparent 40%), radial-gradient(circle at 80% 70%,#06b6d4,transparent 40%)",
  filter:"blur(120px)"
 },

 card:{
  width:"380px",
  padding:"40px",
  borderRadius:"24px",
  backdropFilter:"blur(25px)",
  background:"rgba(255,255,255,0.06)",
  border:"1px solid rgba(255,255,255,0.1)",
  boxShadow:"0 40px 80px rgba(0,0,0,0.6)",
  textAlign:"center",
  color:"white"
 },

 logo:{
  fontSize:"32px",
  marginBottom:"5px",
  fontWeight:"bold"
 },

 tag:{
  fontSize:"14px",
  opacity:"0.8",
  marginBottom:"25px"
 },

 input:{
  width:"100%",
  padding:"13px",
  marginBottom:"15px",
  borderRadius:"10px",
  border:"1px solid rgba(255,255,255,0.1)",
  background:"rgba(255,255,255,0.05)",
  color:"white",
  outline:"none",
  transition:"0.3s"
 },

 passwordBox:{
  position:"relative"
 },

 show:{
  position:"absolute",
  right:"12px",
  top:"13px",
  cursor:"pointer",
  fontSize:"12px",
  opacity:"0.7"
 },

 button:{
  width:"100%",
  padding:"14px",
  borderRadius:"12px",
  border:"none",
  background:"linear-gradient(90deg,#6366f1,#06b6d4)",
  color:"white",
  fontWeight:"bold",
  cursor:"pointer",
  marginTop:"10px",
  boxShadow:"0 10px 30px rgba(99,102,241,0.6)"
 },

 signup:{
  marginTop:"20px",
  fontSize:"14px"
 },

 link:{
  marginLeft:"6px",
  color:"#38bdf8",
  cursor:"pointer"
 },

 error:{
  color:"#ff6b6b",
  fontSize:"13px",
  marginBottom:"10px"
 }

}