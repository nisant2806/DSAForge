const dotEnv = require("dotenv")
dotEnv.config()

const express = require("express")
const mongoose = require("mongoose")
const userRoutes = require("./routes/userRoutes")
const questionRoutes = require("./routes/questionRoutes")
const cors = require("cors")

const app = express()

app.use(cors({
    origin: [
        "http://localhost:5173",
        "https://dsaquestion-gules.vercel.app"
    ],
    credentials: true
}))

app.use(express.json())

app.get("/", (req, res) => {
    res.send("DSA Question API is running successfully")
})

app.use("/user", userRoutes)
app.use("/question", questionRoutes)

const port = process.env.PORT || 5000

mongoose.connect(process.env.MONGODB_URL)
    .then(() => {
        console.log("Database Successfully Connected.")

        app.listen(port, "0.0.0.0", () => {
            console.log(`Server is Running on Port ${port}`)
        })
    })
    .catch((e) => {
        console.error("Cannot Connect to the Database", e)
        process.exit(1)
    })

module.exports = app