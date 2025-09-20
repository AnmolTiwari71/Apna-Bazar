const { verifySender, verifyAdmin, verifySuperAdmin, verifyAll } = require("../middlewares/authentication")
const ProductRouter = require("express").Router()
const {
    getData,
    createData,
    getSingleData,
    updateData,
    deleteData,
} = require("../controllers/ProductController")
const { productUploader } = require("../middlewares/fileUploader")

ProductRouter.get("", verifySender, getData)
ProductRouter.post("", verifyAdmin, productUploader.array("pic"), createData)
ProductRouter.get("/:_id", verifySender, getSingleData)
ProductRouter.put("/:_id", verifyAll, productUploader.array("pic"), updateData)
ProductRouter.delete("/:_id", verifySuperAdmin, deleteData)
module.exports = ProductRouter