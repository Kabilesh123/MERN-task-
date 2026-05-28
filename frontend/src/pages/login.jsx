import { useState } from "react";

import { useNavigate } from "react-router-dom";

import API from "../services/api";

import {
  ToastContainer,
  toast,
} from "react-toastify";

import "react-toastify/dist/ReactToastify.css";

function Login() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({

    email: "",

    password: "",
  });

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value,
    });
  };

const handleLogin = async (e) => {

  e.preventDefault();

  try {

    const response =
      await API.post(
        "/auth/login",
        formData
      );

    console.log(response.data);

    toast.success(
      response.data.message
    );

    navigate("/dashboard");

  } catch (error) {

    console.log(error);

    toast.error(

      error?.response?.data?.message ||

      error?.message ||

      "Login Failed "
    );
  }
};

  return (

    <div className="container mt-5">

      <ToastContainer />

      <div className="row justify-content-center">

        <div className="col-md-4">

          <div className="card p-4">

            <h3 className="text-center mb-4">
              Login
            </h3>

            <form onSubmit={handleLogin}>

              <input
                type="email"
                name="email"
                placeholder="Email"
                className="form-control mb-3"
                onChange={handleChange}
              />

              <input
                type="password"
                name="password"
                placeholder="Password"
                className="form-control mb-3"
                onChange={handleChange}
              />

              <button className="btn btn-primary w-100">

                Login

              </button>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;