import app from "./app.js"
import http from "http"

const server = http.createServer(app)

server.listen(process.env.PORT, () => {
  console.log(`Server started at: ${process.env.PORT}`)
})