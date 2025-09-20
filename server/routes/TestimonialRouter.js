const { verifySender, verifyAdmin, verifySuperAdmin } = require("../middlewares/authentication")
const TestimonialRouter = require("express").Router()
const {
    getData,
    createData,
    getSingleData,
    updateData,
    deleteData,
} = require("../controllers/TestimonialController")
const { testimonialUploader } = require("../middlewares/fileUploader")

TestimonialRouter.get("", verifySender, getData)
TestimonialRouter.post("", verifyAdmin, testimonialUploader.single("pic"), createData)
TestimonialRouter.get("/:_id", verifySender, getSingleData)
TestimonialRouter.put("/:_id", verifyAdmin, testimonialUploader.single("pic"), updateData)
TestimonialRouter.delete("/:_id", verifySuperAdmin, deleteData)
module.exports = TestimonialRouter