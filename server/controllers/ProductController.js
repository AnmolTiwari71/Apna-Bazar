const fs = require("fs")
const Product = require("../models/Product")

async function getData(req, res) {
    try {
        let data = await Product.find()
            .populate("maincategory", ["name"])
            .populate("subcategory", ["name"])
            .populate("brand", ["name"])
            .sort({ _id: -1 })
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
        let data = new Product(req.body)
        if (req.files) {
            data.pic = Array.from(req.files).map(x => x.path)
        }
        await data.save()
        let finalData = await Product.findOne({ _id: data._id })
            .populate("maincategory", ["name"])
            .populate("subcategory", ["name"])
            .populate("brand", ["name"])
        res.send({
            result: "Done",
            data: finalData,
            message: "Record Has Been Created"
        })
    } catch (error) {
        // console.log(error)
        let errorMessage = {}
        error.errors?.name ? errorMessage.name = error.errors.name.message : ""
        error.errors?.maincategory ? errorMessage.maincategory = error.errors.maincategory.message : ""
        error.errors?.subcategory ? errorMessage.subcategory = error.errors.subcategory.message : ""
        error.errors?.brand ? errorMessage.brand = error.errors.brand.message : ""
        error.errors?.color ? errorMessage.color = error.errors.color.message : ""
        error.errors?.size ? errorMessage.size = error.errors.size.message : ""
        error.errors?.baseprice ? errorMessage.baseprice = error.errors.baseprice.message : ""
        error.errors?.discount ? errorMessage.discount = error.errors.discount.message : ""
        error.errors?.finalPrice ? errorMessage.finalPrice = error.errors.finalPrice.message : ""
        error.errors?.stockQuantity ? errorMessage.stockQuantity = error.errors.stockQuantity.message : ""
        error.errors?.pic ? errorMessage.pic = error.errors.pic.message : ""

        if (req.files) {
            Array.from(req.files).forEach(x => fs.unlinkSync(x.path))
        }
        res.status(Object.values(errorMessage).length === 0 ? 500 : 400).send({
            result: "Fail",
            reason: Object.values(errorMessage).length === 0 ? "Internal Server Error" : errorMessage
        })
    }
}

async function getSingleData(req, res) {
    try {
        let data = await Product.findOne({ _id: req.params._id })
            .populate("maincategory", ["name"])
            .populate("subcategory", ["name"])
            .populate("brand", ["name"])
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
        let data = await Product.findOne({ _id: req.params._id })
        if (data) {
            data.name = req.body.name ?? data.name
            data.maincategory = req.body.maincategory ?? data.maincategory
            data.subcategory = req.body.subcategory ?? data.subcategory
            data.brand = req.body.brand ?? data.brand
            data.color = req.body.color ?? data.color
            data.size = req.body.size ?? data.size
            data.basePrice = req.body.basePrice ?? data.basePrice
            data.discount = req.body.discount ?? data.discount
            data.finalPrice = req.body.finalPrice ?? data.finalPrice
            data.stockQuantity = req.body.stockQuantity ?? data.stockQuantity
            data.description = req.body.description ?? data.description
            data.stock = req.body.stock ?? data.stock
            data.active = req.body.active ?? data.active
            data.message = req.body.message ?? data.message

            if (req.body?.oldPics || req.body.oldPics === "") {
                if (req.body.oldPics === "") {
                    data.pic.forEach(x => {
                        try {
                            fs.unlinkSync(x)
                        } catch (error) { }
                    })
                }
                else {
                    data.pic.forEach(x => {
                        if (!(req.body.oldPics.replaceAll("\\", "").includes(x.replaceAll("\\", "")))) {
                            try {
                                fs.unlinkSync(x)
                            } catch (error) { }
                        }
                    })
                }
                data.pic = req.body.oldPics === "" ? [] : req.body.oldPics.split(",")
            }
            if (await data.save() && req.files) {
                data.pic = data.pic.concat(Array.from(req.files).map(x => x.path))
                await data.save()
            }
            let finalData = await Product.findOne({ _id: data._id })
                .populate("maincategory", ["name"])
                .populate("subcategory", ["name"])
                .populate("brand", ["name"])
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
        console.log(error)
        let errorMessage = {}
        error.errors?.name ? errorMessage.name = error.errors.name.message : ""
        error.errors?.maincategory ? errorMessage.maincategory = error.errors.maincategory.message : ""
        error.errors?.subcategory ? errorMessage.subcategory = error.errors.subcategory.message : ""
        error.errors?.brand ? errorMessage.brand = error.errors.brand.message : ""
        error.errors?.color ? errorMessage.color = error.errors.color.message : ""
        error.errors?.size ? errorMessage.size = error.errors.size.message : ""
        error.errors?.baseprice ? errorMessage.baseprice = error.errors.baseprice.message : ""
        error.errors?.discount ? errorMessage.discount = error.errors.discount.message : ""
        error.errors?.finalPrice ? errorMessage.finalPrice = error.errors.finalPrice.message : ""
        error.errors?.stockQuantity ? errorMessage.stockQuantity = error.errors.stockQuantity.message : ""
        error.errors?.pic ? errorMessage.pic = error.errors.pic.message : ""

        if (req.files) {
            Array.from(req.files).forEach(x => fs.unlinkSync(x.path))
        }
        res.status(Object.values(errorMessage).length === 0 ? 500 : 400).send({
            result: "Fail",
            reason: Object.values(errorMessage).length === 0 ? "Internal Server Error" : errorMessage
        })
    }
}

async function deleteData(req, res) {
    try {
        let data = await Product.findOne({ _id: req.params._id })
        if (data) {
            try {
                data.pic.forEach(element => {
                    try {
                        fs.unlinkSync(element)
                    } catch (error) { }
                });
            } catch (error) { }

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