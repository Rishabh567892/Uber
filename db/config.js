import mongoose from "mongoose"

function connectToDB() {
  mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Successfully conneced to DB"))
  .catch(error => console.log(`Error while connecting to DB: ${error.message}`))
}

export default connectToDB;