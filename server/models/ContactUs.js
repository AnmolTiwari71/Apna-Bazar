const mongoose = require("mongoose")

const ContactUsSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "ContactUs Name is Mendatory"]
    },
    email: {
        type: String,
        required: [true, "Email Address is Mendatory"]
    },
    phone: {
        type: String,
        required: [true, "Phone Number is Mendatory"]
    },
    subject: {
        type: String,
        required: [true, "Subject is Mendatory"]
    },
    message: {
        type: String,
        required: [true, "ContactUs Message is Mendatory"]
    },
    active: {
        type: String,
        default: true
    }
}, { timestamps: true })
const ContactUs = new mongoose.model("ContactUs", ContactUsSchema)

module.exports = ContactUs