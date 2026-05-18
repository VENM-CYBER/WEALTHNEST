import axios from "axios"

export const getNAV = async(code)=>{

 const res = await axios.get(
 `https://api.mfapi.in/mf/${code}`
 )

 return res.data.data[0]

}