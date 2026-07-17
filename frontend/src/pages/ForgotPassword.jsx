import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Lock, ArrowLeft } from "lucide-react";
import API from "../services/api";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await API.post("/auth/forgot-password", { email });

      setMessage("Password reset link has been sent to your email.");
    } catch (err) {
      setMessage(
        err.response?.data?.message || "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-violet-700 via-purple-700 to-fuchsia-700 p-6">

      <div className="w-full max-w-md bg-white/95 dark:bg-slate-900 rounded-3xl shadow-2xl p-8">

        <div className="flex justify-center">
          <div className="bg-violet-100 p-5 rounded-full">
            <Lock className="text-violet-600" size={40} />
          </div>
        </div>

        <h1 className="text-3xl font-bold text-center mt-6 text-slate-800 dark:text-white">
          Forgot Password?
        </h1>

        <p className="text-center text-slate-500 mt-3 leading-7">
          Enter your registered email address and we'll send you a password
          reset link.
        </p>

        {message && (
          <div className="mt-6 bg-violet-100 text-violet-700 p-4 rounded-xl text-center">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">

          <div className="relative">

            <Mail
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              size={20}
            />

            <input
              type="email"
              placeholder="Enter your email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-xl py-3 pl-12 pr-4 outline-none focus:ring-2 focus:ring-violet-500"
            />

          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-violet-600 hover:bg-violet-700 transition text-white py-3 rounded-xl font-semibold shadow-lg shadow-violet-600/20"
          >
            {loading ? "Sending..." : "Send Reset Link"}
          </button>

        </form>

        <Link
          to="/login"
          className="flex items-center justify-center gap-2 mt-8 text-violet-600 hover:text-violet-700 font-medium"
        >
          <ArrowLeft size={18} />
          Back to Login
        </Link>

      </div>
    </div>
  );
};

export default ForgotPassword;