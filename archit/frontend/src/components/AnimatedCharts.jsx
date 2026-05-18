import { Line } from "react-chartjs-2"
import {
 Chart as ChartJS,
 CategoryScale,
 LinearScale,
 PointElement,
 LineElement
} from "chart.js"

ChartJS.register(
 CategoryScale,
 LinearScale,
 PointElement,
 LineElement
)

export default function PerformanceChart(){

 const data={
  labels:["Jan","Feb","Mar","Apr"],
  datasets:[
   {
    label:"Portfolio Growth",
    data:[50000,70000,85000,120000]
   }
  ]
 }

 return <Line data={data}/>
}