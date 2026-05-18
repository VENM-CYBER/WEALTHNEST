export default function NetWorth({ investments = [] }) {

 const total = investments.reduce(
  (sum, inv) => sum + (inv.amount || 0),
  0
 )

 return (
  <div>
   <h2>Total Net Worth</h2>
   <h1>₹{total}</h1>
  </div>
 )
}