const { verifySender, verifyAdmin, verifySuperAdmin } = require("../middlewares/authentication")
const MaincategoryRouter = require("express").Router()
const {
    getData,
    createData,
    getSingleData,
    updateData,
    deleteData,
} = require("../controllers/MaincategoryController")
const { maincategoryUploader } = require("../middlewares/fileUploader")

MaincategoryRouter.get("", verifySender, getData)
MaincategoryRouter.post("", verifyAdmin, maincategoryUploader.single("pic"), createData)
MaincategoryRouter.get("/:_id", verifySender, getSingleData)
MaincategoryRouter.put("/:_id", verifyAdmin, maincategoryUploader.single("pic"), updateData)
MaincategoryRouter.delete("/:_id", verifySuperAdmin, deleteData)
module.exports = MaincategoryRouter