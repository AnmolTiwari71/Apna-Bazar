const fs = require("fs")
const passwordValidator = require("password-validator")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

const User = require("../models/User")
const mailer = require("../mailer/index")

var schema = new passwordValidator();
schema
    .is().min(8)                                    // Minimum length 8
    .is().max(100)                                  // Maximum length 100
    .has().uppercase(1)                             // Must have at least 1 uppercase letter
    .has().lowercase(1)                             // Must have at least 1 lowercase letter
    .has().digits(1)                                // Must have at least 1 digit
    .has().not().spaces()                           // Should not have spaces
    .is().not().oneOf(['Passw0rd', 'Password123']); // Blacklist these values
async function getData(req, res) {
    try {
        let data = await User.find().sort({ _id: -1 })
        res.send({
            result: "Done",
            count: data.length,
            data: data
        })
    } catch (error) {
        // console.log(error)
        res.status(500).send({
            result: "Fail",
            reason: "Internal Server Error"
        })
    }
}

async function createData(req, res) {
    var data = new User(req.body)
    if ((req.body.password === req.body.cpassword) && schema.validate(req.body.password)) {
        bcrypt.hash(req.body.password, 12, async (error, hash) => {
            if (error)
                console.log(error)
            else {
                try {
                    data.password = hash
                    await data.save()
                    res.send({
                        result: "Done",
                        data: data,
                        message: "Record Has Been Created"
                    })
                } catch (error) {
                    let errorMessage = {}
                    error.keyValue ? errorMessage.username = "User With This User Name Already Exist" : ""
                    error.keyValue ? errorMessage.email = "User With This Email Address Already Exist" : ""
                    error.errors?.name ? errorMessage.name = error.errors.name.message : ""
                    error.errors?.username ? errorMessage.username = error.errors.username.message : ""
                    error.errors?.email ? errorMessage.email = error.errors.email.message : ""
                    error.errors?.phone ? errorMessage.phone = error.errors.phone.message : ""

                    res.status(Object.values(errorMessage).length === 0 ? 500 : 400).send({
                        result: "Fail",
                        reason: Object.values(errorMessage).length === 0 ? "Internal Server Error" : errorMessage
                    })
                }
            }
        })
    }
    else {
        res.status(400).send({
            result: "Fail",
            reason: {
                password: "Invalid Password. Password Length Must Be 8-100 Character, Should Contain Atleast 1 Upper Case Character, 1 Lower Case Character, 1 Digit, and 1 Special Character"
            }
        })
    }
}

async function getSingleData(req, res) {
    try {
        let data = await User.findOne({ _id: req.params._id })
        if (data) {
            res.send({
                result: "Done",
                data: data
            })
        }
        else {
            res.status(404).send({
                result: "Fail",
                reason: "Record Not Found"
            })
        }
    } catch (error) {
        // console.log(error)
        res.status(500).send({
            result: "Fail",
            reason: "Internal Server Error"
        })
    }
}

async function updateData(req, res) {
    try {
        let data = await User.findOne({ _id: req.params._id })
        if (data) {
            data.name = req.body.name ?? data.name
            data.username = req.body.username ?? data.username
            data.email = req.body.email ?? data.email
            data.phone = req.body.phone ?? data.phone
            data.address = req.body.address ?? data.address
            data.pin = req.body.pin ?? data.pin
            data.city = req.body.city ?? data.city
            data.state = req.body.state ?? data.state
            data.active = req.body.active ?? data.active
            if (await data.save() && req.file) {
                try {
                    fs.unlinkSync(data.pic)
                } catch (error) { }
                data.pic = req.file.path
            }
            await data.save()
            res.send({
                result: "Done",
                data: data,
                message: "Record Has Been Updated"
            })
        }
        else {
            res.status(404).send({
                result: "Fail",
                reason: "Record Not Found"
            })
        }
    } catch (error) {
        let errorMessage = {}
        error.keyValue ? errorMessage.username = "User With This User Name Already Exist" : ""
        error.keyValue ? errorMessage.email = "User With This Email Address Already Exist" : ""
        error.errors?.name ? errorMessage.name = error.errors.name.message : ""
        error.errors?.username ? errorMessage.username = error.errors.username.message : ""
        error.errors?.email ? errorMessage.email = error.errors.email.message : ""
        error.errors?.phone ? errorMessage.phone = error.errors.phone.message : ""

        if (req.file) {
            try {
                fs.unlinkSync(req.file.path)
            } catch (error) { }
        }

        res.status(Object.values(errorMessage).length === 0 ? 500 : 400).send({
            result: "Fail",
            reason: Object.values(errorMessage).length === 0 ? "Internal Server Error" : errorMessage
        })
    }
}

async function deleteData(req, res) {
    try {
        let data = await User.findOne({ _id: req.params._id })
        if (data) {
            try {
                fs.unlinkSync(data.pic)
            } catch (error) { }
            await data.deleteOne()
            res.send({
                result: "Done",
                message: "Record Has Been Deleted"
            })
        }
        else {
            res.status(404).send({
                result: "Fail",
                reason: "Record Not Found"
            })
        }
    } catch (error) {
        // console.log(error)
        res.status(500).send({
            result: "Fail",
            reason: "Internal Server Error"
        })
    }
}

async function login(req, res) {
    try {
        let data = await User.findOne({
            $or: [
                { username: req.body.username },
                { email: req.body.username },
            ]
        })
        if (data) {
            if (await bcrypt.compare(req.body.password, data.password)) {
                let secret_key = data.role === "Buyer" ? process.env.JWT_SECRET_KEY_BUYER : data.role === "Admin" ? process.env.JWT_SECRET_KEY_ADMIN : process.env.JWT_SECRET_KEY_SUPER_ADMIN
                jwt.sign({ data }, secret_key, { expiresIn: 60 * 60 * 24 * 15 }, (error, token) => {
                    if (error)
                        res.status(500).send({
                            result: "Fail",
                            reason: "Internal Server Error"
                        })
                    else {
                        res.send({
                            result: "Done",
                            data: data,
                            token: token
                        })
                    }
                })
                return
            }
        }
        res.status(404).send({
            result: "Fail",
            reason: "Invalid Username of Password"
        })
    } catch (error) {
        // console.log(error)
        res.status(500).send({
            result: "Fail",
            reason: "Internal Server Error"
        })
    }
}

async function forgetPassword1(req, res) {
    try {
        let data = await User.findOne({
            $or: [
                { username: req.body.username },
                { email: req.body.username },
            ]
        })
        if (data) {
            let otp = Number(Number(Math.random().toString().slice(2, 8)).toString().padEnd(6, "1"))
            data.passwordReset = {
                otp: otp,
                time: new Date()
            }
            await data.save()

            mailer.sendMail({
                from: process.env.MAIL_SENDER,
                to: data.email,
                subject: `OTP for Password Reset : ${process.env.SITE_NAME}`,
                html: `
                <div style="max-width: 600px; margin: auto; background-color: #ffffff; padding: 30px; border-radius: 8px; box-shadow: 0 0 10px rgba(0,0,0,0.1);">
      
                    <h2 style="color: #333333; text-align: center;">Password Reset Request</h2>
                    
                    <p style="font-size: 16px; color: #555555;">Hello ${data.name},</p>
                    
                    <p style="font-size: 16px; color: #555555;">
                        We received a request to reset your password for your ${process.env.SITE_NAME} account. Please use the OTP below to proceed with resetting your password:
                    </p>

                    <div style="text-align: center; margin: 30px 0;">
                        <span style="font-size: 32px; font-weight: bold; color: #2c3e50; letter-spacing: 4px;">${otp}</span>
                    </div>

                    <p style="font-size: 14px; color: #777777;">
                        This OTP is valid for 10 minutes. If you did not request a password reset, please ignore this email or contact support.
                    </p>

                    <p style="font-size: 16px; color: #555555;">Thank you,<br>The ${process.env.SITE_NAME} Team</p>
                    </div>
                `
            })
            res.send({
                result: "Done",
                message: "OTP Has Been Sent on Your Registered Email Address"
            })
        }
        else {
            res.status(404).send({
                result: "Fail",
                reason: "User Not Found"
            })
        }
    } catch (error) {
        res.status(500).send({
            result: "Fail",
            reason: "Internal Server Error"
        })
    }
}

async function forgetPassword2(req, res) {
    try {
        let data = await User.findOne({
            $or: [
                { username: req.body.username },
                { email: req.body.username },
            ]
        })
        let currentTime = new Date()
        if (data) {
            if (data.passwordReset?.otp == req.body.otp && (currentTime - data.passwordReset.time) < 600000)
                res.send({
                    result: "Done"
                })
            else {
                res.status(401).send({
                    result: "Fail",
                    reason: "Invalid OTP Or OTP Has Been Expired, Please Try Again"
                })
            }
        }
        else {
            res.status(404).send({
                result: "Fail",
                reason: "UnAuthorized Activity"
            })
        }
    } catch (error) {
        res.status(500).send({
            result: "Fail",
            reason: "Internal Server Error"
        })
    }
}
async function forgetPassword3(req, res) {
    try {
        let data = await User.findOne({
            $or: [
                { username: req.body.username },
                { email: req.body.username },
            ]
        })
        if (data) {
            if (schema.validate(req.body.password)) {
                bcrypt.hash(req.body.password, 12, async (error, hash) => {
                    if (error)
                        console.log(error)
                    else {
                        data.password = hash
                        await data.save()
                        res.send({
                            result: "Done",
                            message: "Password Has Been Reset"
                        })
                    }
                })
            }
            else {
                res.status(400).send({
                    result: "Fail",
                    reason: {
                        password: "Invalid Password. Password Length Must Be 8-100 Character, Should Contain Atleast 1 Upper Case Character, 1 Lower Case Character, 1 Digit, and 1 Special Character"
                    }
                })
            }
        }
        else {
            res.status(404).send({
                result: "Fail",
                reason: "UnAuthorized Activity"
            })
        }
    } catch (error) {
        res.status(500).send({
            result: "Fail",
            reason: "Internal Server Error"
        })
    }
}

module.exports = {
    getData: getData,
    createData: createData,
    getSingleData: getSingleData,
    updateData: updateData,
    deleteData: deleteData,
    login: login,
    forgetPassword1: forgetPassword1,
    forgetPassword2: forgetPassword2,
    forgetPassword3: forgetPassword3
}