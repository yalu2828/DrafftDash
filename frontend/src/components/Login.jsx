import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { loginUser, clearAuthError } from "../store/slices/authSlice";


const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const { loading, error, isAuthenticated } = useSelector(
    (state) => state.auth
  );

  const [formData, setFormData] = useState({
    username: "",
    password: ""
  });

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/dashboard");
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(loginUser(formData));
  };

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100 bg-light">
      <div className="card shadow-lg border-0 rounded-4 p-4" style={{ width: "430px" }}>
        <div className="text-center mb-4">
          <div
            className="mx-auto rounded-circle bg-primary text-white fw-bold d-flex justify-content-center align-items-center"
            style={{ width: "70px", height: "70px", fontSize: "28px" }}
          >
            DD
          </div>

          <h3 className="mt-3 fw-bold text-primary">DraftDash</h3>

          <h5 className="fw-semibold mt-2">Sign in to DraftDash</h5>

          <p className="text-muted mb-0">
            Secure Document Review Workflow System
          </p>
        </div>

        <div className="d-flex justify-content-center mb-3">
          <button className="btn btn-primary me-2">Sign In</button>

          <Link className="btn btn-outline-primary" to="/register">
            Register
          </Link>
        </div>

        {error && (
          <div className="alert alert-danger text-center">{error}</div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="login-username" className="form-label">
              Username
            </label>

            <input
              id="login-username"
              name="username"
              type="text"
              className="form-control"
              placeholder="Enter username"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>

            <div className="mb-4">
              <label htmlFor="login-password" className="form-label">
                Password
              </label>
            
              <div className="input-group">
                <input
                  id="login-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  className="form-control"
                  placeholder="Minimum 8 characters"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
            
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

          <button
            id="login-submit"
            type="submit"
            className="btn btn-primary w-100"
            disabled={loading}
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <div className="mt-4">
          <h6 className="fw-bold text-secondary">Demo accounts:</h6>

          <div className="small text-muted">
            <div>PROJECT_DIRECTOR — director / director123</div>
            <div>CONTENT_CREATOR — creator / creator123</div>
            <div>QUALITY_REVIEWER — reviewer / reviewer123</div>
            <div>GUEST_OBSERVER — guest / guest123</div>
          </div>
        </div>

        <div className="text-center mt-4">
          <small className="text-muted">
            Don't have an account?{" "}
            <Link to="/register" className="text-decoration-none">
              Register
            </Link>
          </small>
        </div>
      </div>
    </div>
  );
};

export default Login;