import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { DASHBOARD_URL } from "../../config";
import "../auth/Auth.css";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const BCRYPT_MAX_BYTES = 72;

function SignUP() {
  const { signup, isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      window.location.replace(DASHBOARD_URL);
    }
  }, [isLoading, isAuthenticated]);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const errors = {};
    const fullName = formData.fullName.trim();
    const email = formData.email.trim();
    const password = formData.password;

    if (!fullName) {
      errors.fullName = "Full name is required";
    } else if (fullName.length < 2) {
      errors.fullName = "Full name must be at least 2 characters";
    } else if (fullName.length > 80) {
      errors.fullName = "Full name cannot exceed 80 characters";
    }

    if (!email) {
      errors.email = "Email is required";
    } else if (!EMAIL_REGEX.test(email)) {
      errors.email = "Please enter a valid email address";
    }

    const passwordBytes = new TextEncoder().encode(password).length;
    if (!password) {
      errors.password = "Password is required";
    } else if (password.length < 8) {
      errors.password = "Password must be at least 8 characters";
    } else if (passwordBytes > BCRYPT_MAX_BYTES) {
      errors.password = "Password cannot exceed 72 bytes";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: "" }));
    }
    if (serverError) {
      setServerError("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate() || isSubmitting) return;

    setIsSubmitting(true);
    setServerError("");

    try {
      await signup({
        fullName: formData.fullName.trim(),
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
      });
      navigate("/login", {
        state: {
          message: "Account created successfully. Please log in to continue.",
        },
      });
    } catch (err) {
      setServerError(
        err.response?.data?.message ||
          "Unable to create account. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-wrapper">
        <div className="auth-card">
          <div className="auth-brand">
            <img src="/Media/logo.svg" alt="Zerodha" />
          </div>
          <h1 className="auth-title">Create your account</h1>
          <p className="auth-subtitle">
            Start exploring the educational demo dashboard
          </p>

          {serverError && (
            <div className="auth-alert auth-alert-error" role="alert">
              {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="auth-field">
              <label htmlFor="signup-fullName" className="auth-label">
                Full name
              </label>
              <div className="auth-input-group">
                <i className="fa-regular fa-user auth-input-icon" aria-hidden="true" />
                <input
                  id="signup-fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  placeholder="Enter your full name"
                  className={`auth-input ${fieldErrors.fullName ? "is-invalid" : ""}`}
                  value={formData.fullName}
                  onChange={handleChange}
                />
              </div>
              {fieldErrors.fullName && (
                <span className="auth-error-text">{fieldErrors.fullName}</span>
              )}
            </div>

            <div className="auth-field">
              <label htmlFor="signup-email" className="auth-label">
                Email address
              </label>
              <div className="auth-input-group">
                <i className="fa-regular fa-envelope auth-input-icon" aria-hidden="true" />
                <input
                  id="signup-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  className={`auth-input ${fieldErrors.email ? "is-invalid" : ""}`}
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
              {fieldErrors.email && (
                <span className="auth-error-text">{fieldErrors.email}</span>
              )}
            </div>

            <div className="auth-field">
              <label htmlFor="signup-password" className="auth-label">
                Password
              </label>
              <div className="auth-input-group">
                <i className="fa-solid fa-lock auth-input-icon" aria-hidden="true" />
                <input
                  id="signup-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="At least 8 characters"
                  className={`auth-input has-toggle ${fieldErrors.password ? "is-invalid" : ""}`}
                  value={formData.password}
                  onChange={handleChange}
                />
                <button
                  type="button"
                  className="auth-toggle-btn"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  <i
                    className={`fa-regular ${showPassword ? "fa-eye-slash" : "fa-eye"}`}
                    aria-hidden="true"
                  />
                </button>
              </div>
              {fieldErrors.password && (
                <span className="auth-error-text">{fieldErrors.password}</span>
              )}
            </div>

            <button
              type="submit"
              className="auth-submit-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Creating account..." : "Sign up"}
            </button>
          </form>
        </div>

        <div className="auth-switch-card">
          Already have an account?{" "}
          <Link to="/login" className="auth-switch-link">
            Log in
          </Link>
        </div>
      </div>
    </div>
  );
}

export default SignUP;
