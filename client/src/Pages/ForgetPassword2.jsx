import React, { useState } from 'react'
import Breadcrum from '../Components/Breadcrum'
import { useNavigate } from 'react-router-dom'

export default function ForgetPasswordPage2() {
  let [otp, setOtp] = useState("")
  let [errorMessage, setErrorMessage] = useState("")

  let navigate = useNavigate()

  function getInputData(e) {
    setOtp(e.target.value)
  }
  async function postData(e) {
    e.preventDefault()
    let response = await fetch(`${process.env.REACT_APP_BACKEND_SERVER}/user/forget-password-2`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "authorization": process.env.REACT_APP_TOKEN
      },
      body: JSON.stringify({ username: localStorage.getItem("reset-password-username"), otp: otp })
    })
    response = await response.json()
    if (response.result === "Done")
      navigate("/forget-password-3")
    else
      setErrorMessage(response.reason)
  }
  return (
    <>
      <Breadcrum title="Login - To Your Account" />

      <div className="container-fluid my-3">
        <div className="row">
          <div className="col-lg-7 col-md-9 col-sm-11 m-auto">
            <h5 className='bg-primary text-light text-center p-2'>Reset Password</h5>
            <form onSubmit={postData}>

              <div className="mb-3">
                <input type="text" name="otp" onChange={getInputData} placeholder='Enter OTP Which is Sent On Your Registered Email Address' className={`form-control border-3 ${errorMessage ? 'border-danger' : 'border-primary'}`} />
                {errorMessage ? <p className='text-danger'>{errorMessage}</p> : null}
              </div>

              <div className="mb-3">
                <button type="submit" className='btn btn-primary w-100'>Submit OTP</button>
              </div>

            </form>
          </div>
        </div>
      </div>
    </>
  )
}
