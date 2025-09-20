const Cart = require("../models/Cart")

async function getData(req, res) {
    try {
        let data = await Cart.find({ user: req.params.userid }).sort({ _id: -1 })
            .populate("user", ["name"])
            .populate({
                path: "product",
                select: "name brand color size finalPrice stockQuantity stock pic",
                populate: {
                    path: "brand",
                    select: "-_id name"
                },
                options: {
                    slice: {
                        pic: 1
                    }
                }
            })
        res.send({
            result: "Done",
            count: data.length,
            data: data
        })
    } catch (error) {
        // console.log(error)
        res.status(500).send({
            result: "Fail",
            reason: "Internal Server Error"
        })
    }
}

async function createData(req, res) {
    try {
        let data = new Cart(req.body)
        await data.save()

        let finalData = await Cart.findOne({ _id: data._id })
            .populate("user", ["name"])
            .populate({
                path: "product",
                select: "name brand color size finalPrice stockQuantity stock pic",
                populate: {
                    path: "brand",
                    select: "-_id name"
                },
                options: {
                    slice: {
                        pic: 1
                    }
                }
            })
        res.send({
            result: "Done",
            data: finalData,
            message: "Record Has Been Created"
        })
    } catch (error) {
        let errorMessage = {}
        error.errors?.user ? errorMessage.user = error.errors.user.message : ""
        error.errors?.product ? errorMessage.product = error.errors.product.message : ""
        error.errors?.qty ? errorMessage.qty = error.errors.qty.message : ""
        error.errors?.total ? errorMessage.total = error.errors.total.message : ""

        res.status(Object.values(errorMessage).length === 0 ? 500 : 400).send({
            result: "Fail",
            reason: Object.values(errorMessage).length === 0 ? "Internal Server Error" : errorMessage
        })
    }
}

async function getSingleData(req, res) {
    try {
        let data = await Cart.findOne({ _id: req.params._id })
            .populate("user", ["name"])
            .populate({
                path: "product",
                select: "name brand color size finalPrice stockQuantity stock pic",
                populate: {
                    path: "brand",
                    select: "-_id name"
                },
                options: {
                    slice: {
                        pic: 1
                    }
                }
            })
        if (data) {
            res.send({
                result: "Done",
                data: data
            })
        }
        else {
            res.status(404).send({
                result: "Fail",
                reason: "Record Not Found"
            })
        }
    } catch (error) {
        // console.log(error)
        res.status(501).send({
            result: "Fail",
            reason: "Internal Server Error"
        })
    }
}

async function updateData(req, res) {
    try {
        let data = await Cart.findOne({ _id: req.params._id })
        if (data) {
            data.qty = req.body.qty ?? data.qty
            data.total = req.body.total ?? data.total
            await data.save()
            let finalData = await Cart.findOne({ _id: data._id })
                .populate("user", ["name"])
                .populate({
                    path: "product",
                    select: "name brand color size finalPrice stockQuantity stock pic",
                    populate: {
                        path: "brand",
                        select: "-_id name"
                    },
                    options: {
                        slice: {
                            pic: 1
                        }
                    }
                })
            res.send({
                result: "Done",
                data: finalData,
                message: "Record Has Been Updated"
            })
        }
        else {
            res.status(404).send({
                result: "Fail",
                reason: "Record Not Found"
            })
        }
    } catch (error) {
        let errorMessage = {}
        error.errors?.name ? errorMessage.name = error.errors.name.message : ""
        error.errors?.pic ? errorMessage.pic = error.errors.pic.message : ""

        res.status(Object.values(errorMessage).length === 0 ? 500 : 400).send({
            result: "Fail",
            reason: Object.values(errorMessage).length === 0 ? "Internal Server Error" : errorMessage
        })
    }
}

async function deleteData(req, res) {
    try {
        let data = await Cart.findOne({ _id: req.params._id })
        if (data) {
            await data.deleteOne()
            res.send({
                result: "Done",
                message: "Record Has Been Deleted"
            })
        }
        else {
            res.status(404).send({
                result: "Fail",
                reason: "Record Not Found"
            })
        }
    } catch (error) {
        // console.log(error)
        res.status(501).send({
            result: "Fail",
            reason: "Internal Server Error"
        })
    }
}

module.exports = {
    getData: getData,
    createData: createData,
    getSingleData: getSingleData,
    updateData: updateData,
    deleteData: deleteData
}