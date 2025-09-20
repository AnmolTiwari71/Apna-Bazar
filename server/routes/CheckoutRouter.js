const { verifyAll, verifyAdmin, verifySuperAdmin } = require("../middlewares/authentication")
const CheckoutRouter = require("express").Router()
const {
    getData,
    createData,
    getSingleData,
    updateData,
    deleteData,
    getUserData,
    order,
    verifyOrder,
} = require("../controllers/CheckoutController")

CheckoutRouter.get("/", verifyAdmin, getData)
CheckoutRouter.get("/user/:userid", verifyAll, getUserData)
CheckoutRouter.post("", verifyAll, createData)
CheckoutRouter.post("/order", verifyAll, order)
CheckoutRouter.post("/verify", verifyAll, verifyOrder)
CheckoutRouter.get("/:_id", verifyAll, getSingleData)
CheckoutRouter.put("/:_id", verifyAdmin, updateData)
CheckoutRouter.delete("/:_id", verifySuperAdmin, deleteData)
module.exports = CheckoutRouter