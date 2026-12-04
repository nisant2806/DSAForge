const express = require("express")
const dotEnv = require("dotenv")
const mongoose = require("mongoose")
const userRoutes = require("./routes/userRoutes")
const questionRoutes = require("./routes/questionRoutes")
const cors = require("cors")

dotEnv.config()

require("./config/redis")

const app = express()
app.use(cors())
app.use(express.json())

app.use("/user", userRoutes)
app.use("/question", questionRoutes)

mongoose.connect(process.env.MONGODB_URL).then(() => {
    console.log("Database Successful Connected.")
}).catch((e) => {
    console.log("Cannot Connect to the Database", e)
})

const port = process.env.PORT
app.listen(port, () => {
    console.log(`Server is Running in Port ${port}`)
})

module.exports = app