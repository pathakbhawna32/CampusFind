
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  Package,
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  ArrowLeft,
  LoaderCircle
} from "lucide-react";

import "./auth.css";

export default function Auth({
  signup = false,
  api,
  app
}) {
  const navigate = useNavigate();
  const [role, setRole] = useState("student");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

    setError("");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (
      signup &&
      form.password !== form.confirmPassword
    ) {
      setError("Passwords do not match.");
      return;
    }

    if (signup && form.password.length < 8) {
      setError(
        "Password must contain at least 8 characters."
      );
      return;
    }

    setBusy(true);

    try {
      const body = {
        email: form.email.trim(),
        password: form.password
      };

      if (signup) {
        body.name = form.name.trim();
      } else {
        body.role = role;
      }

      const { data } = await api.post(
        signup ? "/auth/signup" : "/auth/login",
        body
      );

      if (signup) {
        app.toast("Account created successfully!");
        navigate("/signin");
      } else {
        app.login(data.user, data.token);
        app.toast("Signed in successfully!");
        navigate("/dashboard");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Something went wrong. Please try again."
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="cf-auth-page">

      <div className="cf-auth-glow glow-one"></div>
      <div className="cf-auth-glow glow-two"></div>

      <div className="cf-auth-wrapper">

        <Link to="/" className="cf-auth-brand">
          <Package size={32} />
          Campus<span>Find</span>
        </Link>

        <div className="cf-auth-card">

          <div className="cf-auth-heading">
            <h1>
              {signup ? "Create Account" : "Welcome"}
            </h1>

            <p>
              {signup
                ? "Join your campus community"
                : "Sign in to your account"}
            </p>
          </div>

          {error && (
            <div className="cf-auth-error" role="alert">
              {error}
            </div>
          )}

          {!signup && <div className="cf-role-picker">{['student','admin'].map(r=><button key={r} type="button" disabled={busy} aria-pressed={role===r} onClick={()=>{setRole(r);setError('');setForm(v=>({...v,password:''}));}}>{r==='student'?'Student Login':'Admin Login'}</button>)}</div>}
          <form onSubmit={handleSubmit}>

            {signup && (
              <div className="cf-auth-group">
                <label htmlFor="auth-name">
                  Full Name
                </label>

                <div className="cf-auth-input">
                  <User size={19} />

                  <input
                    id="auth-name"
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={form.name}
                    onChange={handleChange}
                    autoComplete="name"
                    required
                  />
                </div>
              </div>
            )}

            <div className="cf-auth-group">
              <label htmlFor="auth-email">
                Email Address
              </label>

              <div className="cf-auth-input">
                <Mail size={19} />

                <input
                  id="auth-email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            <div className="cf-auth-group">
              <label htmlFor="auth-password">
                Password
              </label>

              <div className="cf-auth-input">
                <Lock size={19} />

                <input
                  id="auth-password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder={
                    signup
                      ? "Create a password"
                      : "Enter your password"
                  }
                  value={form.password}
                  onChange={handleChange}
                  autoComplete={
                    signup
                      ? "new-password"
                      : "current-password"
                  }
                  minLength={signup ? 8 : undefined}
                  required
                />

                <button
                  type="button"
                  className="cf-password-toggle"
                  aria-label={
                    showPassword
                      ? "Hide password"
                      : "Show password"
                  }
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                >
                  {showPassword
                    ? <EyeOff size={19} />
                    : <Eye size={19} />}
                </button>
              </div>

              {signup && (
                <small className="cf-password-hint">
                  Minimum 8 characters
                </small>
              )}
            </div>

            {signup && (
              <div className="cf-auth-group">
                <label htmlFor="auth-confirm">
                  Confirm Password
                </label>

                <div className="cf-auth-input">
                  <Lock size={19} />

                  <input
                    id="auth-confirm"
                    type={showConfirm ? "text" : "password"}
                    name="confirmPassword"
                    placeholder="Confirm your password"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    autoComplete="new-password"
                    required
                  />

                  <button
                    type="button"
                    className="cf-password-toggle"
                    aria-label={
                      showConfirm
                        ? "Hide confirm password"
                        : "Show confirm password"
                    }
                    onClick={() =>
                      setShowConfirm(!showConfirm)
                    }
                  >
                    {showConfirm
                      ? <EyeOff size={19} />
                      : <Eye size={19} />}
                  </button>
                </div>
              </div>
            )}

            <button
              type="submit"
              className="cf-auth-submit"
              disabled={busy}
            >
              {busy ? (
                <>
                  <LoaderCircle
                    size={19}
                    className="cf-auth-spinner"
                  />
                  Please wait...
                </>
              ) : signup ? (
                "Create Account"
              ) : (
                role === "admin" ? "Sign In as Admin" : "Sign In as Student"
              )}
            </button>

          </form>

          {(signup || role === "student") ? <p className="cf-auth-switch">
            {signup
              ? "Already have an account? "
              : "Don't have an account? "}

            <Link to={signup ? "/signin" : "/signup"}>
              {signup ? "Sign In" : "Sign Up"}
            </Link>
          </p> : <p className="cf-auth-switch">Authorized administrators only</p>}

        </div>

        <Link to="/" className="cf-back-home">
          <ArrowLeft size={16} />
          Back to Home
        </Link>

      </div>
    </div>
  );
}
