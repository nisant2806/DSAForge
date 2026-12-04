const express = require("express")
const route = express.Router()
const { createQuestion, getQues, deleteQues } = require("../controllers/questionController")
const { authUser } = require("../middlewares/authUser")
const { authRoles } = require("../middlewares/roleAuth")

route.post("/add-question", authUser, authRoles(["admin"]), createQuestion)
route.get("/", authUser, getQues)
route.delete("/delete-question/:id", authUser, authRoles(["admin"]), deleteQues)

module.exports = route