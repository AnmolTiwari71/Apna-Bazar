import React, { useState } from 'react'
import Breadcrum from '../Components/Breadcrum'
import { useNavigate } from 'react-router-dom'

export default function ForgetPasswordPage3() {
  let [password, setPassword] = useState("")
  let [cpassword, setCPassword] = useState("")
  let [errorMessage, setErrorMessage] = useState("")

  let navigate = useNavigate()

  function getInputData(e) {
    let { name, value } = e.target
    if (name === "password")
      setPassword(value)
    else
      setCPassword(value)
  }
  async function postData(e) {
    e.preventDefault()
    if (cpassword !== password) {
      setErrorMessage("Password and Confirm Password Doesn't Matched")
      return
    }
    let response = await fetch(`${process.env.REACT_APP_BACKEND_SERVER}/user/forget-password-3`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "authorization": process.env.REACT_APP_TOKEN
      },
      body: JSON.stringify({ username: localStorage.getItem("reset-password-username"), password: password })
    })
    response = await response.json()
    if (response.result === "Done") {
      localStorage.removeItem("reset-password-username")
      navigate("/login")
    }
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
                <input type="password" name="password" onChange={getInputData} placeholder='New Password' className={`form-control border-3 ${errorMessage ? 'border-danger' : 'border-primary'}`} />
                {errorMessage ? <p className='text-danger'>{errorMessage}</p> : null}
              </div>

              <div className="mb-3">
                <input type="password" name="cpassword" onChange={getInputData} placeholder='Confirm Password' className={`form-control border-3 ${errorMessage ? 'border-danger' : 'border-primary'}`} />
              </div>

              <div className="mb-3">
                <button type="submit" className='btn btn-primary w-100'>Submit</button>
              </div>

            </form>
          </div>
        </div>
      </div>
    </>
  )
}
