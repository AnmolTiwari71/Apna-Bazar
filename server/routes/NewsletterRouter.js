const { verifySender, verifyAdmin, verifySuperAdmin } = require("../middlewares/authentication")
const NewsletterRouter = require("express").Router()
const {
    getData,
    createData,
    getSingleData,
    updateData,
    deleteData,
} = require("../controllers/NewsletterController")

NewsletterRouter.get("/", verifyAdmin, getData)
NewsletterRouter.post("", verifySender, createData)
NewsletterRouter.get("/:_id", verifyAdmin, getSingleData)
NewsletterRouter.put("/:_id", verifyAdmin, updateData)
NewsletterRouter.delete("/:_id", verifySuperAdmin, deleteData)
module.exports = NewsletterRouter