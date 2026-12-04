const crypto = require("crypto")
const redisClient = require("../congig/redis")
const { transporter } = require("nodemailer")

const generateOtp  = async(req,res) =>{
    const {email} = req.body
    try{
        
    }
}