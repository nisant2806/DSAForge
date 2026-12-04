const authRoles = (authorizationRoles) => async (req, res, next) => {
    if (!req.user || !req.user.role) {
        return res.status(401).json({ "message": "Unauthorized: No user information found" })
    }
    if (!authorizationRoles.includes(req.user.role)) {
        return res.status(403).json({ "message": "Forbidden: Insufficient permissions" })
    }
    next()
}
module.exports = { authRoles }