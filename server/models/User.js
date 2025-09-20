const mongoose = require("mongoose")

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "User Full Name is Mendatory"]
    },
    username: {
        type: String,
        unique: true,
        required: [true, "User Name is Mendatory"]
    },
    email: {
        type: String,
        unique: true,
        required: [true, "User Email Address is Mendatory"]
    },
    phone: {
        type: String,
        required: [true, "User Phone Number is Mendatory"]
    },
    password: {
        type: String,
        required: [true, "User Password is Mendatory"]
    },
    address: {
        type: String
    },
    pin: {
        type: String
    },
    city: {
        type: String
    },
    state: {
        type: String
    },
    passwordReset: {
        type: Object
    },
    pic: {
        type: String
    },
    role: {
        type: String,
        default: "Buyer"
    },
    active: {
        type: Boolean,
        default: true
    }
})
const User = new mongoose.model("User", UserSchema)

module.exports = User