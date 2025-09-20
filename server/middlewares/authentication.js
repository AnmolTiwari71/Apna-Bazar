const jwt = require("jsonwebtoken")

function verifySender(req, res, next) {
    let token = req.headers.authorization
    if (token && token !== "undefined")
        try {
            jwt.verify(token, process.env.JWT_SECRET_KEY_PUBLIC)
            next()
        } catch (error) {
            try {
                jwt.verify(token, process.env.JWT_SECRET_KEY_BUYER)
                next()
            } catch (error) {
                try {
                    jwt.verify(token, process.env.JWT_SECRET_KEY_ADMIN)
                    next()
                } catch (error) {
                    try {
                        jwt.verify(token, process.env.JWT_SECRET_KEY_SUPER_ADMIN)
                        next()
                    } catch (error) {
                        res.status(401).send({
                            result: "Fail",
                            reason: "Authenticaltion Token Verification Failed , Possible Reasons 1. Your Are Not an Authorized Person To Access This API 2. Authentication Token Expired, In That Case Login Again"
                        })
                    }
                }
            }
        }
    else {
        res.status(401).send({
            result: "Fail",
            reason: "You Are Not An Uthorized Person to Access This API"
        })
    }
}
function verifyAll(req, res, next) {
    let token = req.headers.authorization
    if (token && token !== "undefined")
        try {
            jwt.verify(token, process.env.JWT_SECRET_KEY_BUYER)
            next()
        } catch (error) {
            try {
                jwt.verify(token, process.env.JWT_SECRET_KEY_ADMIN)
                next()
            } catch (error) {
                try {
                    jwt.verify(token, process.env.JWT_SECRET_KEY_SUPER_ADMIN)
                    next()
                } catch (error) {
                    res.status(401).send({
                        result: "Fail",
                        reason: "Authenticaltion Token Verification Failed , Possible Reasons 1. Your Are Not an Authorized Person To Access This API 2. Authentication Token Expired, In That Case Login Again"
                    })
                }
            }
        }
    else {
        res.status(401).send({
            result: "Fail",
            reason: "You Are Not An Uthorized Person to Access This API"
        })
    }
}

function verifyAdmin(req, res, next) {
    let token = req.headers.authorization
    if (token && token !== "undefined")
        try {
            jwt.verify(token, process.env.JWT_SECRET_KEY_ADMIN)
            next()
        } catch (error) {
            try {
                jwt.verify(token, process.env.JWT_SECRET_KEY_SUPER_ADMIN)
                next()
            } catch (error) {
                res.status(401).send({
                    result: "Fail",
                    reason: "Authenticaltion Token Verification Failed , Possible Reasons 1. Your Are Not an Authorized Person To Access This API 2. Authentication Token Expired, In That Case Login Again"
                })
            }
        }
    else {
        res.status(401).send({
            result: "Fail",
            reason: "You Are Not An Uthorized Person to Access This API"
        })
    }
}


function verifySuperAdmin(req, res, next) {
    let token = req.headers.authorization
    if (token && token !== "undefined")
        try {
            jwt.verify(token, process.env.JWT_SECRET_KEY_SUPER_ADMIN)
            next()
        } catch (error) {
            res.status(401).send({
                result: "Fail",
                reason: "Authenticaltion Token Verification Failed , Possible Reasons 1. Your Are Not an Authorized Person To Access This API 2. Authentication Token Expired, In That Case Login Again"
            })
        }
    else {
        res.status(401).send({
            result: "Fail",
            reason: "You Are Not An Uthorized Person to Access This API"
        })
    }
}

module.exports = {
    verifySender: verifySender,
    verifyAll: verifyAll,
    verifyAdmin: verifyAdmin,
    verifySuperAdmin: verifySuperAdmin
}