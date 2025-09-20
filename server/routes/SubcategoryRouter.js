const { verifySender, verifyAdmin, verifySuperAdmin } = require("../middlewares/authentication")
const SubcategoryRouter = require("express").Router()
const {
    getData,
    createData,
    getSingleData,
    updateData,
    deleteData,
} = require("../controllers/SubcategoryController")
const { subcategoryUploader } = require("../middlewares/fileUploader")

SubcategoryRouter.get("", verifySender, getData)
SubcategoryRouter.post("", verifyAdmin, subcategoryUploader.single("pic"), createData)
SubcategoryRouter.get("/:_id", verifySender, getSingleData)
SubcategoryRouter.put("/:_id", verifyAdmin, subcategoryUploader.single("pic"), updateData)
SubcategoryRouter.delete("/:_id", verifySuperAdmin, deleteData)
module.exports = SubcategoryRouter