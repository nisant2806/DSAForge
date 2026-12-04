const User = require("../models/User")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const nodemailer = require("nodemailer")

const createUser = async (req, res) => {
    try {
        const { name, email, password, role, collegeName, state } = req.body
        if (!email) {
            return res.status(401).json({ "message": "Email is required." })
        }
        const findUser = await User.findOne({ email })
        if (findUser) {
            return res.status(409).json({ "message": "Email already exists." })
        } else {
            let sign = ["@", "#", "$", "&"]
            let number = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
            let capitalLetters = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"];
            if (!name || !password) {
                return res.status(401).json({ "message": "These fields are required." })
            }
            if (password.length < 8 || password.length > 15) {
                return res.status(401).json({ "message": "Password must be between 8 to 15 charecters." })
            }
            const hasSign = sign.some(s => password.includes(s))
            const hasNumber = number.some(n => password.includes(n.toString()))
            const hasCapital = capitalLetters.some(c => password.includes(c))
            if (!hasSign || !hasNumber || !hasCapital) {
                return res.status(401).json({ "message": "Password must contain at least one capital letter, a number, and a special sign" })
            }
            const hashPass = await bcrypt.hash(password, 10)
            const createNewUser = new User({
                name,
                email,
                password: hashPass,
                collegeName,
                state,
                role
            })
            const saveUser = await createNewUser.save()
            const token = jwt.sign({
                id: saveUser._id, role: role
            }, process.env.JWT_TOKEN)
            return res.status(201).json({ "message": "Created your Account Successfully.", "token": `${token}` })
        }
    } catch (e) {
        console.log(e)
        return res.status(404).json({ "message": "Cannot create the user.", "error": e })
    }
}

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body
        if (!email || !password) {
            return res.status(404).json({ "message": "Cannot login. fill all the details" })
        }
        const findUser = await User.findOne({ email })
        if (findUser) {
            const comparePass = await bcrypt.compare(password, findUser.password)
            if (!comparePass) {
                return res.status(401).json({ "message": "Wrong Password" })
            } else {
                const token = jwt.sign({
                    id: findUser._id, role: findUser.role
                }, process.env.JWT_TOKEN)
                return res.status(200).json({ "message": "Logged in Successfully", "token": token, "role": findUser.role })
            }
        } else {
            return res.status(401).json({ "message": "User not found" })
        }
    } catch (e) {
        return res.status(404).json({ "message": "There is some Error." })
    }
}

const forgotPass = async (req, res) => {
    try {
        const { email } = req.body
        const findUser = await User.findOne({ email })
        if (!findUser) {
            return res.status(404).json({ "message": "Email not found." })
        }
        const token = jwt.sign({ id: findUser._id, role: findUser.role },
            process.env.JWT_TOKEN,
            { expiresIn: "10m" }
        )
        const transport = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL_ID,
                pass: process.env.EMAIL_PASS
            }
        })
        const resetUrl = `${process.env.URL}/reset-pass?token=${token}`
        await transport.sendMail({
            from: process.env.EMAIL_ID,
            to: findUser.email,
            subject: "RESET PASSWORD",
            text: `You Requested for password change. ${resetUrl} click on this url to change your password. This link is valid for 10 minutes. If you are have not requested for the Change of password report to this mail and change the email.`
        })
        return res.status(200).json({ "message": "Check your email for password reset link." })
    } catch (e) {
        return res.status(404).json({ "message": "There is some error in the server.", "error": `${e}` })
    }
}

const resetPassword = async (req, res) => {
    const { token, newPassword } = req.body
    try {
        const decodedToken = jwt.verify(token, process.env.JWT_TOKEN)
        const find = await User.findById(decodedToken.id)
        if (!find) {
            return res.status(404).json({ "message": "Cannot find the user." })
        }
        let hashpass = await bcrypt.hash(newPassword, 10)
        find.password = hashpass
        await find.save()
        return res.status(200).json({ "message": "Password Changed Successfully." })
    } catch (e) {
        return res.status(404).json({ "message": "Error in Resetting Password." })
    }
}

const changePassword = async (req, res) => {
    const { oldpassword, newPassword, email } = req.body
    try {
        const findUser = await User.findOne({ email })
        if (!findUser) {
            return res.status(404).json({ "message": "No user existed." })
        }
        const compare_pass = await bcrypt.compare(oldpassword, findUser.password)
        if (!compare_pass) {
            return res.status(404).json({ "message": "You have entered Wrong Password." })
        }
        let hash_newPass = await bcrypt.hash(newPassword, 10)
        findUser.password = hash_newPass
        await findUser.save()
        return res.status(200).json({ "message": "Your password has been changed." })
    } catch (e) {
        return res.status(404).json({ "message": "There is some error in the server", "error": `${e}` })
    }
}

const getUser = async (req, res) => {
    try {
        const findUser = await User.find()
        if (findUser) {
            return res.status(200).json({ count: findUser.length, findUser })
        } else {
            return res.status(400).json({ "message": "Cannot fetch the User." })
        }
    } catch (e) {
        return res.status(404).json({ "message": "Error in Fetching the data.", "error": `${e}` })
    }
}

const getUserByMail = async (req, res) => {
    try {
        const email = req.query.email || req.user?.email || req.body?.email
        const findByMailId = await User.findOne({ email })
        if (findByMailId) {
            return res.status(200).json({ findByMailId })
        } else {
            return res.status(401).json({ "message": "User is not present in the Database" })
        }
    } catch (e) {
        return res.status(404).json({ "message": "Error in Fetching the data.", "error": `${e}` })
    }
}

const deleteUser = async (req, res) => {
    try {
        const { id } = req.params
        const deleteU = await User.findByIdAndDelete(id)
        if (!deleteU) {
            return res.status(404).json({ "message": "Cannot delete the user / User not found." })
        }
        return res.status(200).json({ "message": "User deleted successfully." })
    } catch (e) {
        return res.status(500).json({ "message": "Error in Deleting the data.", "error": `${e.message || e}` })
    }
}

module.exports = { createUser, loginUser, getUser, getUserByMail, forgotPass, resetPassword, changePassword, deleteUser } 