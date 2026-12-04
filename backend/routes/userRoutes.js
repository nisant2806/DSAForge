const express = require("express")
const route = express.Router()
const { createUser, loginUser, getUser, forgotPass, resetPassword, changePassword, deleteUser, getUserByMail } = require("../controllers/userController")
const { authUser } = require("../middlewares/authUser")
const { authRoles } = require("../middlewares/roleAuth")

route.post("/add-user", createUser)
route.post("/login", loginUser)
route.post("/forgot-pass", forgotPass)
route.post("/reset-pass", resetPassword)
route.post("/change-pass", authUser, changePassword)
route.get("/", authUser, authRoles(["admin"]), getUser)
route.get("/get-user", authUser, getUserByMail)
route.delete("/delete-user/:id", authUser, authRoles(["admin"]), deleteUser)


module.exports = route