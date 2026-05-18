import express from "express"
import multer from "multer"
import Certificate from "../models/Certificate.js"
import auth from "../middleware/authMiddleware.js"

const router = express.Router()

const storage = multer.memoryStorage()

const upload = multer({storage})

router.post("/",auth,upload.single("file"),async(req,res)=>{

 const file = req.file

 const cert = new Certificate({

  userId:req.user.id,
  name:file.originalname,
  data:file.buffer,
  contentType:file.mimetype

 })

 await cert.save()

 res.json("Certificate uploaded")

})

export default router