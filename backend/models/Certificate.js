import mongoose from "mongoose"

const CertificateSchema = new mongoose.Schema({

 userId:String,

 name:String,

 data:Buffer,

 contentType:String

})

export default mongoose.model("Certificate",CertificateSchema)