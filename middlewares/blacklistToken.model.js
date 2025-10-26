import mongoose from "mongoose";

const blacklistSchema = new mongoose.Schema({
  token: {
    type: String,
    required: true,
    unique: true
  },
  createdAt: {
    type: Date,
    default: Date.now(),
    expires: 15*24*60*60
  }
})

export default mongoose.model('BlacklistToken', blacklistSchema)