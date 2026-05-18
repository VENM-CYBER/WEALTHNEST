import mongoose from "mongoose"

const investmentSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true
  },
  type: {
    type: String,
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  date: {
    type: String,
    required: true
  }
})

const Investment = mongoose.model("Investment", investmentSchema)

export default Investment