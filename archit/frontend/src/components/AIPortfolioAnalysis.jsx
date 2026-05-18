export default function AIPortfolioAnalysis({ investments = [] }) {

 const total = investments.reduce(
  (sum, i) => sum + Number(i.amount || 0),
  0
 )

 const stocks = investments
  .filter(i => i.type === "Stocks")
  .reduce((sum, i) => sum + Number(i.amount || 0), 0)

 const stockPercent = total ? (stocks / total) * 100 : 0

 let advice = ""

 if (stockPercent > 60) {
  advice = "⚠️ High stock exposure. Consider diversification."
 } 
 else if (stockPercent < 20) {
  advice = "📈 Portfolio is conservative. Consider adding growth assets."
 } 
 else {
  advice = "✅ Balanced portfolio."
 }

 return (

  <div>

   <h3>AI Portfolio Analysis</h3>

   <p>Total Investment: ₹{total}</p>

   <p>Stock Exposure: {stockPercent.toFixed(1)}%</p>

   <p style={{fontWeight:"bold"}}>
    {advice}
   </p>

  </div>

 )

}