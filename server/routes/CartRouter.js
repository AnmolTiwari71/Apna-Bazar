const { verifyAll } = require("../middlewares/authentication")
const CartRouter = require("express").Router()
const {
    getData,
    createData,
    getSingleData,
    updateData,
    deleteData,
} = require("../controllers/CartController")

CartRouter.get("/user/:userid", verifyAll, getData)
CartRouter.post("", verifyAll, createData)
CartRouter.get("/:_id", verifyAll, getSingleData)
CartRouter.put("/:_id", verifyAll, updateData)
CartRouter.delete("/:_id", verifyAll, deleteData)
module.exports = CartRouter