import React, { useState } from 'react'
import Breadcrum from '../Components/Breadcrum'
import { Link, useNavigate } from 'react-router-dom'

export default function LoginPage() {
  let [data, setData] = useState({
    username: "",
    password: ""
  })
  let [errorMessage, setErrorMessage] = useState("")
  let navigate = useNavigate()

  function getInputData(e) {
    let { name, value } = e.target
    setData((old) => {
      return {
        ...old,
        [name]: value
      }
    })
  }
  async function postData(e) {
    e.preventDefault()
    let response = await fetch(`${process.env.REACT_APP_BACKEND_SERVER}/user/login`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "authorization": process.env.REACT_APP_TOKEN
      },
      body: JSON.stringify({ ...data })
    })
    response = await response.json()
    if (response.result === "Done") {
      if (response.data.active === false)
        setErrorMessage("Your Account is Blocked for Some Reason. Please Contact Us to UnBlock Your Account")
      else {
        localStorage.setItem("login", true)
        localStorage.setItem("name", response.data.name)
        localStorage.setItem("userid", response.data._id)
        localStorage.setItem("role", response.data.role)
        localStorage.setItem("token", response.token)
        if (response.data.role === "Buyer")
          navigate("/profile")
        else
          navigate("/admin")
      }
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
            <h5 className='bg-primary text-light text-center p-2'>Login to Your Account</h5>
            <form onSubmit={postData}>

              <div className="mb-3">
                <input type="text" name="username" onChange={getInputData} placeholder='User Name' className={`form-control border-3 ${errorMessage ? 'border-danger' : 'border-primary'}`} />
                {errorMessage ? <p className='text-danger'>{errorMessage}</p> : null}
              </div>

              <div className="mb-3">
                <input type="password" name="password" onChange={getInputData} placeholder='Password' className={`form-control border-3 border-primary`} />
              </div>

              <div className="mb-3">
                <button type="submit" className='btn btn-primary w-100'>Login</button>
              </div>

            </form>
            <div className='d-flex justify-content-between'>
              <Link to="/forget-password-1">Forget Password</Link>
              <Link to="/signup">Doesn't Have an Account?Please Signup</Link>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
