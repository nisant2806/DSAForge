const jwt = require("jsonwebtoken")

const authUser = async (req, res, next) => {
    try {
        const authHeader = req.header("Authorization")
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ "message": "No Auth token Provided." })
        }
        const splitHeader = authHeader.split(" ")[1]
        if (!splitHeader) {
            return res.status(401).json({ "message": "No Auth token Provided." })
        }
        jwt.verify(splitHeader, process.env.JWT_TOKEN, (err, user) => {
            if (err) {
                return res.status(401).json({ "message": "Invalid or Expired Token." })
            }
            req.user = user
            next()
        })
    } catch (e) {
        return res.status(500).json({ "message": "Authentication error", "error": `${e.message || e}` })
    }
}
module.exports = { authUser }