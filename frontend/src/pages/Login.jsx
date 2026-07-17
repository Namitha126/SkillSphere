import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, LogIn } from "lucide-react";
import heroImage from "../assets/pic.png";
import authService from "../services/authService";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  // State Trackers
  const [identifier, setIdentifier] = useState(""); 
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Submit Handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!identifier || !password) {
      setError("Please fill in all fields.");
      return;
    }
try {
  setLoading(true);
  const response = await authService.login({ 
    email: identifier, 
    password 
  });

  if (response.success) {
  localStorage.setItem("token", response.token);

  localStorage.setItem(
    "user",
    JSON.stringify({
      _id: response._id,
      name: response.name,
      email: response.email,
      token: response.token,
    })
  );

  navigate("/dashboard");
}
}
   catch (err) {
      setError(err.response?.data?.message || "Connection failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white flex items-center justify-center px-6 py-10 transition-colors duration-200">
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-transparent transition-colors duration-200">
        
        {/* Left Side Branding */}
        <div className="hidden lg:flex flex-col items-center justify-center bg-gradient-to-br from-violet-600 via-purple-700 to-slate-100 dark:to-slate-900 p-10">
          <img
            src={heroImage}
            alt="Login"
            className="w-[400px] object-contain"
          />
          <h2 className="text-3xl font-bold mt-8 text-white">Welcome Back!</h2>
          <p className="text-purple-100 dark:text-slate-200 text-center mt-4 leading-7 max-w-md">
            Continue your journey of learning, teaching, and growing with the SkillSphere community.
          </p>
        </div>

        {/* Right Side Form Panel */}
        <div className="p-10 md:p-14">
          <div className="mb-10">
            <h1 className="text-4xl font-bold text-slate-900 dark:text-white">Login</h1>
            <p className="text-slate-500 dark:text-slate-400 mt-2">Sign in to your SkillSphere account.</p>
          </div>

          {/* Dynamic Error Banner */}
          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 text-red-600 dark:text-red-400 rounded-xl text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email / Username */}
            <div>
              <label className="block mb-2 text-sm text-slate-600 dark:text-slate-300">Email or Username</label>
              <input
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                disabled={loading}
                placeholder="Enter your email or username"
                required
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl px-4 py-3 outline-none focus:border-violet-500 transition disabled:opacity-50"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block mb-2 text-sm text-slate-600 dark:text-slate-300">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading}
                  placeholder="Enter your password"
                  required
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl px-4 py-3 pr-12 outline-none focus:border-violet-500 transition disabled:opacity-50"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={loading}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-violet-600 dark:hover:text-violet-400 disabled:opacity-50 cursor-pointer"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-slate-600 dark:text-slate-300 cursor-pointer select-none">
                <input type="checkbox" disabled={loading} className="accent-violet-600 w-4 h-4" />
                Remember Me
              </label>
              <Link
    to="/forgot-password"
    className="text-sm text-violet-600 hover:text-violet-700 font-medium"
  >
    Forgot Password?
  </Link>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-violet-600 hover:bg-violet-700 disabled:bg-violet-800/50 text-white transition duration-300 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer shadow-md shadow-violet-600/10"
            >
              <LogIn size={20} />
              {loading ? "Signing in..." : "Login"}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center my-8">
            <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700"></div>
            <span className="px-4 text-slate-400 text-sm font-medium">OR</span>
            <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700"></div>
          </div>

          {/* Register Link */}
          <p className="text-center text-slate-500 dark:text-slate-400">
            Don't have an account?{" "}
            <Link to="/register" className="text-violet-600 dark:text-violet-400 hover:text-violet-700 dark:hover:text-violet-300 font-semibold">
              Create one
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
};

export default Login;