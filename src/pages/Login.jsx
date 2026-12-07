
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

function Login() {
  const { setUser } = useAuth();
  const navigate = useNavigate();

  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Enter your email and password");
      return;
    }

    if (isRegister && !name.trim()) {
      setError("Enter your name");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters");
      return;
    }

    try {
      setLoading(true);

      const endpoint = isRegister ? "register" : "login";

      const payload = isRegister
        ? { name, email, password }
        : { email, password };

      const response = await api.post(
        `/auth/${endpoint}`,
        payload
      );

      if (response.data.success) {
        setUser(response.data.user);
        navigate("/dashboard", { replace: true });
      }

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Authentication failed"
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-5">

      <div className="w-full max-w-5xl bg-white rounded-3xl overflow-hidden shadow-2xl grid md:grid-cols-2">

        <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950 text-white p-10 flex flex-col justify-between">

          <div>
            <h1 className="text-3xl font-bold text-cyan-400">
              HydraVeyra
            </h1>

            <p className="text-slate-400 text-sm mt-2">
              River Intelligence System
            </p>
          </div>

          <div className="py-12">
            <div className="text-6xl mb-7">🌊</div>

            <h2 className="text-4xl font-bold">
              Every River
              <br />
              Tells a Story.
            </h2>

            <p className="text-slate-300 mt-5 leading-7">
              Monitor water quality, understand environmental
              changes and build a healthier future through
              intelligent river analysis.
            </p>
          </div>

          <p className="text-xs text-slate-500">
            © 2026 HydraVeyra
          </p>
        </div>

        <div className="p-8 sm:p-12 flex flex-col justify-center">

          <h2 className="text-3xl font-bold text-slate-900">
            {isRegister ? "Create Account" : "Welcome Back"}
          </h2>

          <p className="text-slate-500 mt-2 mb-8">
            Access your monitoring workspace.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">

            {isRegister && (
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Full Name
                </label>

                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border"
                  placeholder="Enter your name"
                  required
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-semibold mb-2">
                Email Address
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border"
                placeholder="Enter your email"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 pr-16 rounded-xl border"
                  placeholder="Minimum 8 characters"
                  minLength={8}
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-3 text-cyan-700"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {error && (
              <p className="bg-red-50 text-red-600 text-sm p-3 rounded-lg">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-semibold py-3 rounded-xl disabled:opacity-50"
            >
              {loading
                ? "Please wait..."
                : isRegister
                  ? "Create Account"
                  : "Sign In"}
            </button>

          </form>

          <p className="text-center text-sm text-slate-500 mt-6">
            {isRegister
              ? "Already have an account? "
              : "Don't have an account? "}

            <button
              type="button"
              onClick={() => {
                setIsRegister(!isRegister);
                setError("");
                setPassword("");
              }}
              className="text-cyan-700 font-semibold"
            >
              {isRegister ? "Login" : "Register"}
            </button>
          </p>

        </div>
      </div>
    </div>
  );
}

export default Login;
