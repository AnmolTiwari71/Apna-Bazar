const { verifySender, verifyAdmin, verifySuperAdmin } = require("../middlewares/authentication")
const ContactUsRouter = require("express").Router()
const {
    getData,
    createData,
    getSingleData,
    updateData,
    deleteData,
} = require("../controllers/ContactUsController")

ContactUsRouter.get("/", verifyAdmin, getData)
ContactUsRouter.post("", verifySender, createData)
ContactUsRouter.get("/:_id", verifyAdmin, getSingleData)
ContactUsRouter.put("/:_id", verifyAdmin, updateData)
ContactUsRouter.delete("/:_id", verifySuperAdmin, deleteData)
module.exports = ContactUsRouter