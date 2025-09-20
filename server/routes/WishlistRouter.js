const { verifyAll } = require("../middlewares/authentication")
const WishlistRouter = require("express").Router()
const {
    getData,
    createData,
    getSingleData,
    updateData,
    deleteData,
} = require("../controllers/WishlistController")

WishlistRouter.get("/user/:userid", verifyAll, getData)
WishlistRouter.post("", verifyAll, createData)
WishlistRouter.get("/:_id", verifyAll, getSingleData)
WishlistRouter.put("/:_id", verifyAll, updateData)
WishlistRouter.delete("/:_id", verifyAll, deleteData)
module.exports = WishlistRouter