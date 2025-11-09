import React from 'react'
import './Login.css'
function Login() {
    return (
        <div className="login-page">
            <form className="login-form d-flex flex-column row-gap-2 justify-content-center">
                <h1>Please Login</h1>
                <div className="form-floating mb-3">
                    <input type="email" className="form-control" id="floatingInput" placeholder="name@example.com" />
                    <label htmlFor="floatingInput">Email address</label>
                </div>
                <div className="form-floating">
                    <input type="password" className="form-control" id="floatingPassword" placeholder="Password" required />
                    <label htmlFor="floatingPassword">Password</label>
                </div>
                <button className=" btn btn-success w-100 ">Login</button>
            </form>
        
            
        </div>
    )
}

export default Login