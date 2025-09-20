const { verifySender, verifyAll, verifyAdmin, verifySuperAdmin } = require("../middlewares/authentication")
const UserRouter = require("express").Router()
const {
    getData,
    createData,
    getSingleData,
    updateData,
    deleteData,
    login,
    forgetPassword1,
    forgetPassword2,
    forgetPassword3,
} = require("../controllers/UserController")
const { userUploader } = require("../middlewares/fileUploader")

UserRouter.get("", verifyAdmin, getData)
UserRouter.post("", verifySender, createData)
UserRouter.get("/:_id", verifyAll, getSingleData)
UserRouter.put("/:_id", verifyAll, userUploader.single("pic"), updateData)
UserRouter.delete("/:_id", verifySuperAdmin, deleteData)
UserRouter.post("/login", verifySender, login)
UserRouter.post("/forget-password-1", verifySender, forgetPassword1)
UserRouter.post("/forget-password-2", verifySender, forgetPassword2)
UserRouter.post("/forget-password-3", verifySender, forgetPassword3)
module.exports = UserRouter