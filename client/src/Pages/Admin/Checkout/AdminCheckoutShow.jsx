import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';

import Breadcrum from '../../../Components/Breadcrum'
import Sidebar from '../Sidebar'
import { useParams } from 'react-router-dom'

import { getCheckout, updateCheckout } from "../../../Redux/ActionCreators/CheckoutActionCreators"
import Cart from '../../../Components/Cart';
export default function AdminCheckoutShow() {
    let { _id } = useParams()
    let [data, setData] = useState({})
    let [flag, setFlag] = useState(false)

    let [orderStatus, setOrderStatus] = useState("")
    let [paymentStatus, setPaymentStatus] = useState("")

    let dispatch = useDispatch()
    let CheckoutStateData = useSelector(state => state.CheckoutStateData)

    function updateRecord() {
        if (window.confirm("Are You Sure to Update Status : ")) {
            data.orderStatus = orderStatus
            data.paymentStatus = paymentStatus
            dispatch(updateCheckout({ ...data }))
            setFlag(!flag)
        }
    }

    async function getAPIData() {
        dispatch(getCheckout())
        if (CheckoutStateData.length) {
            let item = CheckoutStateData.find(x => x._id === _id)
            setOrderStatus(item.orderStatus)
            setPaymentStatus(item.paymentStatus)
            setData(item)
        }
    }
    useEffect(() => {
        getAPIData()
    }, [CheckoutStateData.length])
    return (
        <>
            <Breadcrum title="Admin" />
            <div className="container-fluid my-3">
                <div className="row">
                    <div className="col-md-3">
                        <Sidebar />
                    </div>
                    <div className="col-md-9">
                        <h5 className='bg-primary w-100 p-2 text-light text-center'>Checkout Query</h5>
                        <div className="table-responsive">
                            <table className='table table-bordered table-hover table-striped'>
                                <tbody>
                                    <tr>
                                        <th>Id</th>
                                        <td>{data._id}</td>
                                    </tr>
                                    <tr>
                                        <th>User</th>
                                        <td>
                                            {data.user?.name}<br />
                                            {data.user?.phone},{data.user?.email}<br />
                                            {data.user?.address}<br />
                                            {data.user?.pin},{data.user?.city},{data.user?.state}<br />

                                        </td>
                                    </tr>
                                    <tr>
                                        <th>Order Status</th>
                                        <td>{data.orderStatus}
                                            {
                                                data.orderStatus !== "Delivered" ?
                                                    <select name="orderStatus" onChange={(e) => setOrderStatus(e.target.value)} value={orderStatus} className='form-select border-3 border-primary mt-3'>
                                                        <option>Order is Placed</option>
                                                        <option>Order is Packed</option>
                                                        <option>Order is Ready to Ship</option>
                                                        <option>Order is Shipped</option>
                                                        <option>Order is in Transit</option>
                                                        <option>Order is Reached at the Final Delivery Station</option>
                                                        <option>Order is Out for Delivery</option>
                                                        <option>Delivered</option>
                                                    </select> : null
                                            }
                                        </td>
                                    </tr>
                                    <tr>
                                        <th>Payment Mode</th>
                                        <td>{data.paymentMode}</td>
                                    </tr>
                                    <tr>
                                        <th>Payment Status</th>
                                        <td>{data.paymentStatus}
                                            {
                                                data.paymentStatus !== "Done" ?
                                                    <select name="paymentStatus" onChange={(e) => setPaymentStatus(e.target.value)} value={paymentStatus} className='form-select border-3 border-primary mt-3'>
                                                        <option>Pending</option>
                                                        <option>Done</option>
                                                    </select> : null
                                            }
                                        </td>
                                    </tr>
                                    <tr>
                                        <th>Subtotal</th>
                                        <td>&#8377;{data.subtotal}</td>
                                    </tr>
                                    <tr>
                                        <th>Shipping</th>
                                        <td>&#8377;{data.shipping}</td>
                                    </tr>
                                    <tr>
                                        <th>Total</th>
                                        <td>&#8377;{data.total}</td>
                                    </tr>
                                    <tr>
                                        <th>Date</th>
                                        <td>{new Date(data.createdAt).toLocaleString()}</td>
                                    </tr>
                                    <tr>
                                        <th>RPPID</th>
                                        <td>{data.rppid ? data.rppid : "N/A"}</td>
                                    </tr>
                                    <tr>
                                        <td colSpan={2}>
                                            {
                                                data.orderStatus !== "Delivered" || data.paymentStatus !== "Done" ?
                                                    <button className='w-100 btn btn-primary' onClick={updateRecord}>Update</button> : null
                                            }
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        {data.products && data.products.length ? <Cart title="Products in Order" data={data.products} />
                            : null}
                    </div>
                </div>
            </div>
        </>
    )
}
