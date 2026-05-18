import {useState} from "react"

export default function SIPCalculator(){

 const [sip,setSip] = useState(5000)

 const future = sip*12*10*1.12

 return(

 <div>

 <h3>SIP Calculator</h3>

 <input value={sip} onChange={e=>setSip(e.target.value)}/>

 <p>Future Value ₹ {future}</p>

 </div>

 )

}