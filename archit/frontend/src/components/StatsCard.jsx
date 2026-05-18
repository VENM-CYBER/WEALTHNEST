export default function StatsCard({title,value}){

 return(

 <div style={styles.card}>

  <p style={styles.title}>{title}</p>

  <h2>{value}</h2>

 </div>

 )

}

const styles={

 card:{
  background:"rgba(255,255,255,0.05)",
  padding:"20px",
  borderRadius:"14px",
  color:"white",
  backdropFilter:"blur(10px)",
  border:"1px solid rgba(255,255,255,0.1)",
  width:"220px"
 },

 title:{
  fontSize:"14px",
  opacity:"0.7"
 }

}