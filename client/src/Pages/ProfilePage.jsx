import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

import Breadcrum from '../Components/Breadcrum'
import Profile from '../Components/Profile'

import { getWishlist, deleteWishlist } from "../Redux/ActionCreators/WishlistActionCreators"
import { getCheckout } from "../Redux/ActionCreators/CheckoutActionCreators"
import Cart from '../Components/Cart'
export default function ProfilePage() {
  let [wishlist, setWishlist] = useState([])
  let [orders, setOrders] = useState([])

  let WishlistStateData = useSelector((state) => state.WishlistStateData)
  let CheckoutStateData = useSelector((state) => state.CheckoutStateData)

  let dispatch = useDispatch()

  function deleteRecord(_id) {
    if (window.confirm("Are You Sure to Delete That Item : ")) {
      dispatch(deleteWishlist({ _id: _id }))
      getWishlistAPIData()
    }
  }

  function getWishlistAPIData() {
    dispatch(getWishlist())
    if (WishlistStateData.length)
      setWishlist(WishlistStateData)
    else
      setWishlist([])
  }
  useEffect(() => {
    getWishlistAPIData()
  }, [WishlistStateData.length])


  useEffect(() => {
    (() => {
      dispatch(getCheckout())
      if (CheckoutStateData.length) {
        setOrders(CheckoutStateData)
      }
    })()
  }, [CheckoutStateData.length])
  return (
    <>
      <Breadcrum title="Profile" />
      <div className="container my-3">
        <Profile title="Buyer" />

        <h5 className='bg-primary text-center p-2 text-light'>Wishlist Section</h5>
        {
          wishlist.length ?
            <>
              <div className="table-responsive">
                <table className='table table-bordered table-striped table-hover'>
                  <thead>
                    <tr>
                      <th></th>
                      <th>Name</th>
                      <th>Brand</th>
                      <th>Color</th>
                      <th>Size</th>
                      <th>Stock</th>
                      <th>Price</th>
                      <th></th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {
                      wishlist.map(item => {
                        return <tr key={item._id}>
                          <td>
                            <Link to={`${process.env.REACT_APP_IMAGE_SERVER}${item.product.pic}`} target='_blank' rel='noreferrer'>
                              <img src={`${process.env.REACT_APP_IMAGE_SERVER}${item.product.pic}`} width={80} height={50} alt="" />
                            </Link>
                          </td>
                          <td>{item.product.name}</td>
                          <td>{item.product.brand.name}</td>
                          <td>{item.product.color}</td>
                          <td>{item.product.size}</td>
                          <td>{item.product.stockQuantity ? `${item.product.stockQuantity} Left In Stock` : "Out Of Stock"}</td>
                          <td>&#8377;{item.product.finalPrice}</td>
                          <td><Link to={`/product/${item.product._id}`} className='btn btn-primary'><i className='fa fa-shopping-cart fs-4'></i></Link></td>
                          <td><button className='btn btn-danger' onClick={() => deleteRecord(item._id)}><i className='fa fa-trash'></i></button></td>
                        </tr>
                      })
                    }
                  </tbody>
                </table>
              </div>
            </> :
            <div className='text-center py-3'>
              <h3>No Items in Wishlist</h3>
              <Link to="/shop" className='btn btn-primary'>Shop Now</Link>
            </div>
        }
        <h5 className='bg-primary text-center p-2 text-light'>Order History Section</h5>
        {
          orders.length ?
            <>
              {
                orders.map(item => {
                  return <div className="row mt-2 border-bottom border-3 border-secondary" key={item._id}>
                    <div className="col-md-4">
                      <div className="table-responsive">
                        <table className='table table-bordered table-striped table-hover'>
                          <tbody>
                            <tr>
                              <th>Order Id</th>
                              <td>{item._id}</td>
                            </tr>
                            <tr>
                              <th>Order Status</th>
                              <td>{item.orderStatus}</td>
                            </tr>
                            <tr>
                              <th>Payment Mode</th>
                              <td>{item.paymentMode}</td>
                            </tr>
                            <tr>
                              <th>Payment Status</th>
                              <td>{item.paymentStatus} {item.paymentMode!=="COD" && item.paymentStatus==="Pending"?<Link to={`/payment/${item._id}`} className='btn btn-primary'>Pay Now</Link>:null}</td>
                            </tr>
                            <tr>
                              <th>Subtotal</th>
                              <td>&#8377;{item.subtotal}</td>
                            </tr>
                            <tr>
                              <th>Shipping</th>
                              <td>&#8377;{item.shipping}</td>
                            </tr>
                            <tr>
                              <th>Total</th>
                              <td>&#8377;{item.total}</td>
                            </tr>
                            <tr>
                              <th>Date</th>
                              <td>{new Date(item.date).toLocaleString()}</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                    <div className="col-md-8">
                      <Cart title="Products in Order" data={item.products}/>
                    </div>
                  </div>
                })
              }
            </> :
            <div className='text-center py-3'>
              <h3>No Order History Found</h3>
              <Link to="/shop" className='btn btn-primary'>Shop Now</Link>
            </div>
        }
      </div>
    </>
  )
}
