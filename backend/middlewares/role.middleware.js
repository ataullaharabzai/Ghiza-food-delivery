const authorizeRoles = (...role) => {
    return (req, res, next) => {
        if(!role.includes(req.owner.role)) {
            const error = new Error("Access denied, you do not have permission")
            error.statusCode = 403
            return next(error)
        }

        next()
    }
}

module.exports = authorizeRoles