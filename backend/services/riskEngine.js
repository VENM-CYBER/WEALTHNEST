export const calculateRisk = (investments)=>{

 let stocks = investments.filter(
 i=>i.type==="Stocks"
 )

 if(stocks.length>5) return "High Risk"

 if(stocks.length>2) return "Medium Risk"

 return "Low Risk"

}