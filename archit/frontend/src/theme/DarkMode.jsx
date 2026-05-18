import {useState} from "react"

export default function DarkMode(){

 const [dark,setDark] = useState(false)

 return(

 <button onClick={()=>{

 document.body.classList.toggle("dark")

 setDark(!dark)

 }}>

 Toggle Dark Mode

 </button>

 )

}