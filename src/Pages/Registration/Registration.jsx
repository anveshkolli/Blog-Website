import React from 'react'
import './Registration.css'
function Registration() {
    return (
        <div className="registration-page">
            <form className="registration-form d-flex flex-column row-gap-2 justify-content-center">
                <h1>Please Register</h1>
                <div className="form-floating mb-3">
                    <input type="Name" className="form-control" id="floatingInput" placeholder="Name" />
                    <label htmlFor="floatingInput">Name</label>
                </div>
                <div className="form-floating">
                    <input type="Contact number" className="form-control" id="floatingPassword" placeholder="Contact number" required />
                    <label htmlFor="floatingPassword">Contact number</label>
                </div>
                <div className="form-floating mb-3">
                    <input type="email" className="form-control" id="floatingInput" placeholder="name@example.com" />
                    <label htmlFor="floatingInput">Email address</label>
                </div>
                <div className="form-floating mb-3">
                    <input type="password" className="form-control" id="floatingPassword" placeholder="Password" required />
                    <label htmlFor="floatingPassword">Password</label>
                </div>
                <button className=" btn btn-success w-100 ">Register</button>
            </form>
        
            
        </div>
    )
}

export default Registration