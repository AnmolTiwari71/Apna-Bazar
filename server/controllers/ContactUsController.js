const ContactUs = require("../models/ContactUs")

async function getData(req, res) {
    try {
        let data = await ContactUs.find().sort({ _id: -1 })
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
        let data = new ContactUs(req.body)
        await data.save()


        res.send({
            result: "Done",
            data: data,
            message: "Record Has Been Created"
        })
    } catch (error) {
        let errorMessage = {}
        error.errors?.name ? errorMessage.name = error.errors.name.message : ""
        error.errors?.email ? errorMessage.email = error.errors.email.message : ""
        error.errors?.phone ? errorMessage.phone = error.errors.phone.message : ""
        error.errors?.subject ? errorMessage.subject = error.errors.subject.message : ""
        error.errors?.message ? errorMessage.message = error.errors.message.message : ""

        res.status(Object.values(errorMessage).length === 0 ? 500 : 400).send({
            result: "Fail",
            reason: Object.values(errorMessage).length === 0 ? "Internal Server Error" : errorMessage
        })
    }
}

async function getSingleData(req, res) {
    try {
        let data = await ContactUs.findOne({ _id: req.params._id })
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
        let data = await ContactUs.findOne({ _id: req.params._id })
        if (data) {
            data.active = req.body.active ?? data.active
            await data.save()
            res.send({
                result: "Done",
                data: data,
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
        res.status(501).send({
            result: "Fail",
            reason: "Internal Server Error"
        })
    }
}

async function deleteData(req, res) {
    try {
        let data = await ContactUs.findOne({ _id: req.params._id })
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