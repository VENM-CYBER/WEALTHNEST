import { motion } from "framer-motion"

import SIPCalculator from "../components/SIPCalculator"
import NetWorth from "../components/NetWorth"
import RiskMeter from "../components/RiskMeter"
import AnimatedCharts from "../components/AnimatedCharts"
import Sidebar from "../components/Sidebar"
import InvestmentManager from "../components/InvestmentManager"
import CertificateUpload from "../components/CertificateUpload"
import PortfolioChart from "../components/PortfolioChart"
import StatsCard from "../components/StatsCard"
import AIPortfolioAnalysis from "../components/AIPortfolioAnalysis"

export default function Dashboard(){

 const investments = []   // prevents reduce() error in NetWorth

 return(

 <div style={styles.layout}>

 <Sidebar/>

 <div style={styles.container}>

 <motion.h1
 style={styles.title}
 initial={{opacity:0,y:-20}}
 animate={{opacity:1,y:0}}
 transition={{duration:0.5}}
 >
 AI Investment Dashboard
 </motion.h1>

 {/* TOP GRID */}

 <div style={styles.grid}>

 <motion.div style={styles.card} whileHover={{scale:1.03}}>
 <NetWorth investments={investments}/>
 </motion.div>

 <motion.div style={styles.card} whileHover={{scale:1.03}}>
 <RiskMeter/>
 </motion.div>

 <motion.div style={styles.card} whileHover={{scale:1.03}}>
 <StatsCard/>
 </motion.div>

 <motion.div style={styles.card} whileHover={{scale:1.03}}>
 <PortfolioChart/>
 </motion.div>

 </div>

 {/* CHART */}

 <motion.div
 style={styles.largeCard}
 whileHover={{scale:1.01}}
 >
 <AnimatedCharts/>
 </motion.div>

 {/* SIP */}

 <motion.div
 style={styles.largeCard}
 whileHover={{scale:1.01}}
 >
 <SIPCalculator/>
 </motion.div>

 {/* AI ANALYSIS */}

 <motion.div
 style={styles.largeCard}
 whileHover={{scale:1.01}}
 >
 <AIPortfolioAnalysis/>
 </motion.div>

 {/* INVESTMENT MANAGER */}

 <motion.div
 style={styles.largeCard}
 whileHover={{scale:1.01}}
 >
 <InvestmentManager/>
 </motion.div>

 {/* CERTIFICATE UPLOAD */}

 <motion.div
 style={styles.largeCard}
 whileHover={{scale:1.01}}
 >
 <CertificateUpload/>
 </motion.div>

 </div>

 </div>

 )

}

const styles={

 layout:{
  display:"flex",
  background:"#020617",
  minHeight:"100vh",
  color:"white"
 },

 container:{
  flex:1,
  padding:"40px"
 },

 title:{
  marginBottom:"30px",
  fontSize:"32px",
  fontWeight:"bold"
 },

 grid:{
  display:"grid",
  gridTemplateColumns:"repeat(4,1fr)",
  gap:"20px"
 },

 card:{
  padding:"25px",
  borderRadius:"20px",
  background:"rgba(255,255,255,0.05)",
  backdropFilter:"blur(20px)",
  border:"1px solid rgba(255,255,255,0.1)",
  boxShadow:"0 10px 40px rgba(0,0,0,0.4)"
 },

 largeCard:{
  marginTop:"25px",
  padding:"25px",
  borderRadius:"20px",
  background:"rgba(255,255,255,0.05)",
  backdropFilter:"blur(20px)",
  border:"1px solid rgba(255,255,255,0.1)",
  boxShadow:"0 10px 40px rgba(0,0,0,0.4)"
 }

}