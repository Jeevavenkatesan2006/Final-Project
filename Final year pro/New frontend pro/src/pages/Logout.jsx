// src/pages/Login.jsx
import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import AnimatedAuthLamp from "../components/AnimatedAuthLamp";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth(); // your AuthContext should expose login(email, password)
  const from = location.state?.from?.pathname || "/dashboard";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Basic client-side validation
  const validate = () => {
    if (!email.trim()) return "Email is required.";
    // simple email check
    if (!/^\S+@\S+\.\S+$/.test(email)) return "Enter a valid email address.";
    if (!password) return "Password is required.";
    if (password.length < 6) return "Password must be at least 6 characters.";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const v = validate();
    if (v) {
      setError(v);
      return;
    }

    setLoading(true);
    try {
      // call your AuthContext login function
      // expected: login(email, password) -> resolves on success, throws/rejects on failure
      await login(email.trim(), password);
      // navigate to intended page
      navigate(from, { replace: true });
    } catch (err) {
      // show friendly error
      setError(
        (err && err.message) ||
          "Login failed. Check your credentials or try again later."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-sky-50 flex items-center justify-center py-20 px-4">
      <div className="max-w-3xl w-full grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

        {/* Left: Optional illustration / lamp */}
        <div className="hidden lg:flex items-center justify-center">
          {/* Animated lamp: clicking wires navigates to signup/login */}
          <AnimatedAuthLamp />
        </div>

        {/* Right: Card */}
        <div className="mx-auto w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 text-center mb-6">Login</h2>

          {error && (
            <div className="mb-4 text-sm text-red-700 bg-red-50 p-3 rounded">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="sr-only">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300"
                autoComplete="email"
              />
            </div>

            <div className="relative">
              <label className="sr-only">Password</label>
              <input
                type={showPwd ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300 pr-10"
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPwd((s) => !s)}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 p-1 rounded"
                aria-label={showPwd ? "Hide password" : "Show password"}
              >
                {showPwd ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full mt-2 px-4 py-3 rounded-lg text-white font-semibold shadow-md transition ${
                loading
                  ? "bg-blue-400 cursor-not-allowed"
                  : "bg-gradient-to-r from-blue-600 to-indigo-600 hover:opacity-95"
              }`}
            >
              {loading ? "Signing in..." : "Login"}
            </button>
          </form>

          <div className="mt-4 text-center text-sm text-gray-600">
            Dont have an account?{" "}
            <Link to="/signup" className="text-blue-600 font-medium hover:underline">
              Sign Up
            </Link>
          </div>

          {/* Small footer note */}
          <div className="mt-6 text-xs text-gray-400 text-center">
            By continuing you agree to our Terms & Privacy.
          </div>
        </div>
      </div>

      {/* Mobile: lamp at bottom-right (optional) */}
      <div className="lg:hidden fixed bottom-6 right-6 z-[60]">
        <AnimatedAuthLamp className="w-36 h-auto" />
      </div>
    </div>
  );
}
