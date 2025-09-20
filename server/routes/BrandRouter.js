const { verifySender, verifyAdmin, verifySuperAdmin } = require("../middlewares/authentication")
const BrandRouter = require("express").Router()
const {
    getData,
    createData,
    getSingleData,
    updateData,
    deleteData,
} = require("../controllers/BrandController")
const { brandUploader } = require("../middlewares/fileUploader")

BrandRouter.get("", verifySender, getData)
BrandRouter.post("", verifyAdmin, brandUploader.single("pic"), createData)
BrandRouter.get("/:_id", verifySender, getSingleData)
BrandRouter.put("/:_id", verifyAdmin, brandUploader.single("pic"), updateData)
BrandRouter.delete("/:_id", verifySuperAdmin, deleteData)
module.exports = BrandRouter