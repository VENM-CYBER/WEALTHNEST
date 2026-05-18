import { useState } from "react"

export default function InvestmentManager(){

 const [type,setType] = useState("FD")
 const [amount,setAmount] = useState("")
 const [date,setDate] = useState("")
 const [investments,setInvestments] = useState([])

 function addInvestment(){

  if(!amount || !date) return

  const newInvestment = {
   type,
   amount,
   date
  }

  setInvestments([...investments,newInvestment])
  setAmount("")
  setDate("")
 }

 return(

 <div>

 <h3>Add Investment</h3>

 <select
 value={type}
 onChange={(e)=>setType(e.target.value)}
 >

 <option>FD</option>
 <option>RD</option>
 <option>Mutual Fund</option>
 <option>Stocks</option>
 <option>SIP</option>

 </select>

 <br/><br/>

 <input
 placeholder="Amount"
 value={amount}
 onChange={(e)=>setAmount(e.target.value)}
 />

 <br/><br/>

 <input
 type="date"
 value={date}
 onChange={(e)=>setDate(e.target.value)}
 />

 <br/><br/>

 <button onClick={addInvestment}>
 Add Investment
 </button>

 <hr/>

 <h4>Your Investments</h4>

 {investments.map((inv,i)=>(
  <p key={i}>
   {inv.type} — ₹{inv.amount} — {inv.date}
  </p>
 ))}

 </div>

 )

}