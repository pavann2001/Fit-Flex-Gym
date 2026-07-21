import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const Login = () => {

  let navigate = useNavigate();

  let [formData, setFormData] = useState({
    email: "",
    password: ""
  })

  let handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  let handleSubmit = async (e) => {
    e.preventDefault();

    try {

      // Admin Login
      if (
        formData.email === "admin@fitflex.com" &&
        formData.password === "admin123"
      ) {

        localStorage.setItem("user", JSON.stringify({
          username: "Admin",
          role: "admin"
        }))

        toast.success("Welcome Back Admin")

        setTimeout(() => {
          navigate("/")
        }, 1200)

        return;
      }

      // Registered User Login
      let response = await axios.get("http://localhost:3000/register");

      let user = response.data.find(
        (item) =>
          item.email === formData.email &&
          item.password === formData.password
      );

      if (user) {

        localStorage.setItem("user", JSON.stringify(user))

        toast.success(`Welcome Back ${user.username}`)

        setTimeout(() => {
          navigate("/")
        }, 1200)

      } else {
        toast.error("Invalid Email or Password")
      }

    } catch (error) {
      console.log(error)
      toast.error("Something went wrong")
    }
  }

  return (
    <section className="auth-page">
      <form className="auth-form" onSubmit={handleSubmit}>

        <h2>Login</h2>
        <p className="auth-sub">
          Sign in to manage members and payments
        </p>

        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="you@example.com"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          placeholder="••••••••"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <button type="submit">Login</button>

        <p className="auth-switch">
          Don't have an account? <Link to="/register">Create an account</Link>
        </p>

        <p className="auth-hint">
          <strong>Admin Login</strong><br />
          Email: admin@fitflex.com<br />
          Password: admin123
        </p>

      </form>
    </section>
  )
}

export default Login;