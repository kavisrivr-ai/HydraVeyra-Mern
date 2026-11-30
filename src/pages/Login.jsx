
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("userEmail", email.trim());

    navigate("/dashboard");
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

            <h2 className="text-4xl font-bold leading-tight">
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
            Welcome Back
          </h2>

          <p className="text-slate-500 mt-2 mb-8">
            Sign in to access your monitoring workspace.
          </p>

          <form onSubmit={handleLogin} className="space-y-6">

            <div>
              <label className="block text-sm font-semibold mb-2 text-slate-700">
                Email Address
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-4 py-3 rounded-xl border border-slate-300 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 text-slate-700">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full px-4 py-3 pr-16 rounded-xl border border-slate-300 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-3 text-sm text-cyan-700 font-semibold"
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
              className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-semibold py-3 rounded-xl transition shadow-lg"
            >
              Sign In →
            </button>

          </form>

          <p className="text-xs text-slate-400 text-center mt-8">
            River Water Quality Monitoring Platform
          </p>

        </div>
      </div>
    </div>
  );
}

export default Login;
