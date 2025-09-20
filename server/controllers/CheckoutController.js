const Checkout = require("../models/Checkout")
const mailer = require("../mailer/index")
const Razorpay = require("razorpay")

//Payment API
async function order(req, res) {
    try {
        const instance = new Razorpay({
            key_id: process.env.RPKEYID,
            key_secret: process.env.RPSECRETKEY,
        });

        const options = {
            amount: req.body.amount * 100,
            currency: "INR"
        };

        instance.orders.create(options, (error, order) => {
            if (error) {
                console.log(error);
                return res.status(500).json({ message: "Something Went Wrong!" });
            }
            res.status(200).json({ data: order });
        });
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error!" });
        console.log(error);
    }
}

async function verifyOrder(req, res) {
    try {
        var check = await Checkout.findOne({ _id: req.body.checkid })
        check.rppid = req.body.razorpay_payment_id
        check.paymentStatus = "Done"
        check.paymentMode = "Net Banking"
        await check.save()
        res.status(200).send({ result: "Done", message: "Payment SuccessFull" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal Server Error!" });
    }
}
async function getData(req, res) {
    try {
        let data = await Checkout.find().sort({ _id: -1 })
            .populate("user", ["name", "email", "phone", "address", "pin", "city", "state"])
            .populate({
                path: "products.product",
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
async function getUserData(req, res) {
    try {
        let data = await Checkout.find({ user: req.params.userid }).sort({ _id: -1 })
            .populate("user", ["name", "email", "phone", "address", "pin", "city", "state"])
            .populate({
                path: "products.product",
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
        let data = new Checkout(req.body)
        await data.save()

        let finalData = await Checkout.findOne({ _id: data._id })
            .populate("user", ["name", "email", "phone", "address", "pin", "city", "state"])
            .populate({
                path: "products.product",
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

        mailer.sendMail({
            from: process.env.MAIL_SENDER,
            to: finalData.user.email,
            subject: `Order Confirmation - ${process.env.SITE_NAME}`,
            html: `
                <div style="width:100%; background-color:#f6f6f6; padding:20px 0;">
                    <div style="max-width:600px; margin:0 auto; background:#ffffff; border-radius:8px; overflow:hidden; box-shadow:0 0 10px rgba(0,0,0,0.05);">
                    
                    <!-- Header -->
                    <div style="background:#4CAF50; color:#ffffff; text-align:center; padding:20px;">
                        <h1 style="margin:0; font-size:24px;">${process.env.SITE_NAME}</h1>
                        <p style="margin:5px 0 0; font-size:16px;">Order Confirmation</p>
                    </div>

                    <!-- Content -->
                    <div style="padding:20px; color:#333333;">
                        <h2 style="margin-top:0; font-size:20px;">Hi ${finalData.user.name},</h2>
                        <p style="font-size:14px; line-height:1.6;">
                        Thank you for shopping with <strong>${process.env.SITE_NAME}</strong>! 🎉<br>
                        Your order <strong>#${finalData._id}</strong> has been successfully placed on <strong>${new Date(finalData.createdAt).toLocaleString()}</strong>.
                        </p>

                        <!-- Order Details -->
                        <div style="background:#f9f9f9; border:1px solid #ddd; border-radius:5px; padding:15px; margin:20px 0; font-size:14px; line-height:1.6;">
                        <p style="margin:0 0 8px;"><strong>Order Summary:</strong></p>
                        <p style="margin:4px 0;">Items: ${finalData.products.length}</p>
                        <p style="margin:4px 0;">Total Amount: ₹${finalData.total}</p>
                        <p style="margin:4px 0;">Payment Method: ${finalData.paymentMode}</p>
                        <p style="margin:4px 0;">Shipping Address: ${finalData.user.address}<br>${finalData.user.pin},${finalData.user.city},${finalData.user.state}</p>
                        </div>

                        <p style="font-size:14px; line-height:1.6;">
                        We’ll notify you once your order is shipped. You can track your order anytime using the button below:
                        </p>

                        <p style="text-align:center; margin:25px 0;">
                        <a href="${process.env.FRONT_END_URL}/profile" 
                            style="display:inline-block; background:#4CAF50; color:#ffffff; text-decoration:none; padding:12px 20px; border-radius:5px; font-weight:bold; font-size:14px;">
                            Track My Order
                        </a>
                        </p>

                        <p style="font-size:14px; line-height:1.6;">
                        If you have any questions, feel free to reply to this email. We’re always happy to help.
                        </p>
                        <p style="font-size:14px; line-height:1.6;">Thank you for choosing <strong>${process.env.SITE_NAME}</strong>! ❤️</p>
                    </div>

                    <!-- Footer -->
                    <div style="text-align:center; font-size:12px; color:#777; padding:15px; background:#fafafa;">
                        <p style="margin:0;">&copy; 2025 ${process.env.SITE_NAME}. All Rights Reserved.</p>
                    </div>

                    </div>
                </div>
  `
        }, (error) => {
            if (error)
                console.log(error)
        })
        res.send({
            result: "Done",
            data: finalData,
            message: "Record Has Been Created"
        })
    } catch (error) {
        let errorMessage = {}
        error.errors?.user ? errorMessage.user = error.errors.user.message : ""
        error.errors?.subtotal ? errorMessage.subtotal = error.errors.subtotal.message : ""
        error.errors?.shipping ? errorMessage.shipping = error.errors.shipping.message : ""
        error.errors?.total ? errorMessage.total = error.errors.total.message : ""

        res.status(Object.values(errorMessage).length === 0 ? 500 : 400).send({
            result: "Fail",
            reason: Object.values(errorMessage).length === 0 ? "Internal Server Error" : errorMessage
        })
    }
}

async function getSingleData(req, res) {
    try {
        let data = await Checkout.findOne({ _id: req.params._id })
            .populate("user", ["name", "email", "phone", "address", "pin", "city", "state"])
            .populate({
                path: "products.product",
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
        let data = await Checkout.findOne({ _id: req.params._id })
        if (data) {
            data.orderStatus = req.body.orderStatus ?? data.orderStatus
            data.paymentMode = req.body.paymentMode ?? data.paymentMode
            data.paymentStatus = req.body.paymentStatus ?? data.paymentStatus
            data.rppid = req.body.rppid ?? data.rppid
            await data.save()
            let finalData = await Checkout.findOne({ _id: data._id })
                .populate("user", ["name", "email", "phone", "address", "pin", "city", "state"])
                .populate({
                    path: "products.product",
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
        res.status(501).send({
            result: "Fail",
            reason: "Internal Server Error"
        })
    }
}

async function deleteData(req, res) {
    try {
        let data = await Checkout.findOne({ _id: req.params._id })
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
    getUserData: getUserData,
    createData: createData,
    getSingleData: getSingleData,
    updateData: updateData,
    deleteData: deleteData,
    order: order,
    verifyOrder: verifyOrder
}