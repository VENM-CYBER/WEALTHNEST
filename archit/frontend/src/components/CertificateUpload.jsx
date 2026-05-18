import { useState } from "react"

export default function CertificateUpload(){

 const [files,setFiles] = useState({})

 function handleUpload(type,file){

  setFiles({
   ...files,
   [type]:file.name
  })

 }

 return(

 <div>

 <h3>Upload Certificates</h3>

 <div style={{marginBottom:"15px"}}>

 FD Certificate  
 <input
 type="file"
 onChange={(e)=>handleUpload("FD",e.target.files[0])}
 />

 </div>

 <div style={{marginBottom:"15px"}}>

 RD Certificate  
 <input
 type="file"
 onChange={(e)=>handleUpload("RD",e.target.files[0])}
 />

 </div>

 <div style={{marginBottom:"15px"}}>

 Mutual Fund Statement  
 <input
 type="file"
 onChange={(e)=>handleUpload("MF",e.target.files[0])}
 />

 </div>

 <div style={{marginBottom:"15px"}}>

 Stocks Contract Note  
 <input
 type="file"
 onChange={(e)=>handleUpload("Stocks",e.target.files[0])}
 />

 </div>

 <hr/>

 <h4>Uploaded Files</h4>

 {Object.keys(files).map((key)=>(
  <p key={key}>
   {key}: {files[key]}
  </p>
 ))}

 </div>

 )

}