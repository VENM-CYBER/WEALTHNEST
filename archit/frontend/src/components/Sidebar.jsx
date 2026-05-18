export default function Sidebar(){

 return(

 <div style={styles.sidebar}>

 <h2 style={styles.logo}>WealthNest</h2>

 <ul style={styles.menu}>
  <li>Dashboard</li>
  <li>Portfolio</li>
  <li>Investments</li>
  <li>Analytics</li>
  <li>Settings</li>
 </ul>

 </div>

 )

}

const styles={

 sidebar:{
  width:"220px",
  height:"100vh",
  background:"#020617",
  color:"white",
  padding:"30px"
 },

 logo:{
  marginBottom:"40px"
 },

 menu:{
  listStyle:"none",
  padding:"0",
  display:"flex",
  flexDirection:"column",
  gap:"20px",
  cursor:"pointer"
 }

}