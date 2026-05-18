import {
 LineChart,
 Line,
 XAxis,
 YAxis,
 Tooltip,
 ResponsiveContainer
} from "recharts"

const data = [
 {month:"Jan",value:2000},
 {month:"Feb",value:3500},
 {month:"Mar",value:4200},
 {month:"Apr",value:5000},
 {month:"May",value:7200},
]

export default function PortfolioChart(){

 return(

 <div style={styles.chart}>

 <h3>Portfolio Growth</h3>

 <ResponsiveContainer width="100%" height={250}>

 <LineChart data={data}>

 <XAxis dataKey="month"/>
 <YAxis/>
 <Tooltip/>

 <Line
 type="monotone"
 dataKey="value"
 stroke="#6366f1"
 strokeWidth={3}
 />

 </LineChart>

 </ResponsiveContainer>

 </div>

 )

}

const styles={

 chart:{
  marginTop:"30px",
  background:"rgba(255,255,255,0.05)",
  padding:"20px",
  borderRadius:"14px",
  color:"white"
 }

}