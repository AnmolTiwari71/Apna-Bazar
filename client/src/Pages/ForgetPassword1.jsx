import React, { useState } from 'react'
import Breadcrum from '../Components/Breadcrum'
import { useNavigate } from 'react-router-dom'

export default function ForgetPasswordPage1() {
  let [username, setUsername] = useState("")
  let [errorMessage, setErrorMessage] = useState("")

  let navigate = useNavigate()

  function getInputData(e) {
    setUsername(e.target.value)
  }
  async function postData(e) {
    e.preventDefault()
    let response = await fetch(`${process.env.REACT_APP_BACKEND_SERVER}/user/forget-password-1`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "authorization": process.env.REACT_APP_TOKEN
      },
      body: JSON.stringify({ username: username })
    })
    response = await response.json()
    if (response.result === "Done") {
      localStorage.setItem("reset-password-username", username)
      navigate("/forget-password-2")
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
                <input type="text" name="username" onChange={getInputData} placeholder='User Name or Registered Email Address' className={`form-control border-3 ${errorMessage ? 'border-danger' : 'border-primary'}`} />
                {errorMessage ? <p className='text-danger'>{errorMessage}</p> : null}
              </div>

              <div className="mb-3">
                <button type="submit" className='btn btn-primary w-100'>Send OTP</button>
              </div>

            </form>
          </div>
        </div>
      </div>
    </>
  )
}
