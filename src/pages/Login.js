
import { useState } from "react";
import { Link } from "react-router-dom";

function Login() {

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Handle Input Changes
  function handleChange(e) {

    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });

    setErrors({
      ...errors,
      [name]: ""
    });

    setSuccess(false);
  }

  // Handle Form Submission
  function handleSubmit(e) {

    e.preventDefault();

    let newErrors = {};

    // Email Validation
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    }
    else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Enter a valid email address";
    }

    // Password Validation
    if (!formData.password) {
      newErrors.password = "Password is required";
    }
    else if (formData.password.length < 6) {
      newErrors.password = "Password must contain at least 6 characters";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {

      setSuccess(true);

      setFormData({
        email: "",
        password: ""
      });

    }
    else {
      setSuccess(false);
    }
  }

  return (

    <div className="auth-page">

      <div className="auth-container">

        <h2>Welcome Back</h2>

        {/* Success Message */}

        {success && (
          <div className="auth-success">
            <h3>Login Successful!</h3>
            <p>Welcome to MyStore.</p>
          </div>
        )}

        <form className="auth-form" onSubmit={handleSubmit}>

          {/* Email */}

          <label>Email</label>

          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
          />

          {errors.email && (
            <p className="auth-error">
              {errors.email}
            </p>
          )}

          {/* Password */}

          <label>Password</label>

          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
          />

          {errors.password && (
            <p className="auth-error">
              {errors.password}
            </p>
          )}

          {/* Show Password */}

          <div className="show-password">

            <input
              type="checkbox"
              checked={showPassword}
              onChange={() => setShowPassword(!showPassword)}
            />

            <label>Show Password</label>

          </div>

          {/* Login Button */}

          <button type="submit" className="auth-btn">
            Login
          </button>

        </form>

        {/* Register Link */}

        <p className="auth-link">
          Don't have an account?{" "}
          <Link to="/register">Register</Link>
        </p>

      </div>

    </div>
  );
}

export default Login;
