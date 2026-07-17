import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, UserPlus } from "lucide-react";
import heroImage from "../assets/regpic.png";
import authService from "../services/authService";
import { parseInputToSkillsArray } from "../utils/helpers"; 

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();

  // State Trackers for Form Fields
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    skillsToTeach: "",
    skillsToLearn: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Synchronously track form text mutations
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Form Submit Registration Handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const { fullName, email, password, confirmPassword, skillsToTeach, skillsToLearn } = formData;

    // Frontend Validation Checks
    if (!fullName || !email || !password || !confirmPassword) {
      setError("Please fill in all core registration fields.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      // Constructing payload cleanly matching backend expectations
      const registrationPayload = {
        name: fullName.trim(), 
        email: email.trim(),
        password: password,
        skillsToTeach: parseInputToSkillsArray(skillsToTeach), 
        skillsToLearn: parseInputToSkillsArray(skillsToLearn)  
      };

      const response = await authService.register(registrationPayload);
      console.log("Raw Response Data received by Component:", response);
      
      if (response.success) {
        navigate("/dashboard");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white flex items-center justify-center px-6 py-10 transition-colors duration-200">
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-transparent transition-colors duration-200">
        
        {/* Left Side Branding */}
       <div className="hidden lg:flex flex-col justify-center items-center bg-gradient-to-br from-violet-700 via-purple-700 to-slate-900 p-12 relative overflow-hidden">

  {/* Decorative Blur */}
  <div className="absolute -top-24 -left-20 w-72 h-72 bg-violet-500/20 rounded-full blur-3xl"></div>
  <div className="absolute -bottom-24 -right-20 w-72 h-72 bg-fuchsia-500/20 rounded-full blur-3xl"></div>

  {/* Hero Image */}
  <img
    src={heroImage}
    alt="Join SkillSphere"
    className="relative z-10 w-[540px] xl:w-[620px] object-contain drop-shadow-2xl"
  />

  {/* Heading */}
  <div className="relative z-10 text-center mt-8">
    <h2 className="text-4xl font-extrabold text-white leading-tight">
      Learn.
      <span className="text-violet-300"> Teach.</span>
      <br />
      Grow Together.
    </h2>

    <p className="mt-5 text-lg text-purple-100 max-w-lg leading-8">
      Join a vibrant community where students exchange skills,
      collaborate on ideas, and grow through meaningful learning
      experiences.
    </p>
  </div>

  {/* Feature Pills */}
  <div className="relative z-10 flex flex-wrap justify-center gap-3 mt-10">
    <span className="px-4 py-2 rounded-full bg-white/10 backdrop-blur text-white text-sm">
      🎓 Learn New Skills
    </span>

    <span className="px-4 py-2 rounded-full bg-white/10 backdrop-blur text-white text-sm">
      🤝 Skill Exchange
    </span>

    <span className="px-4 py-2 rounded-full bg-white/10 backdrop-blur text-white text-sm">
      🚀 Grow Together
    </span>
  </div>

</div>

        {/* Right Side Form Panel */}
        <div className="p-10 md:p-14">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white">Create Account</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 mb-8">Start your learning journey today.</p>

          {/* Dynamic Error Banner */}
          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 text-red-600 dark:text-red-400 rounded-xl text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Full Name */}
            <div>
             <label className="block mb-2 text-sm text-slate-600 dark:text-slate-300">
  Full Name <span className="text-red-500">*</span>
</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                disabled={loading}
                placeholder="Enter your full name"
                required
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl px-4 py-3 outline-none focus:border-violet-500 transition disabled:opacity-50"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block mb-2 text-sm text-slate-600 dark:text-slate-300">Email <span className="text-red-500">*</span></label>
              <input
                type="type"
                name="email"
                value={formData.email}
                onChange={handleChange}
                disabled={loading}
                placeholder="Enter your email"
                required
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl px-4 py-3 outline-none focus:border-violet-500 transition disabled:opacity-50"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block mb-2 text-sm text-slate-600 dark:text-slate-300">Password <span className="text-red-500">*</span></label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  disabled={loading}
                  placeholder="Create a password"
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

            {/* Confirm Password */}
            <div>
              <label className="block mb-2 text-sm text-slate-600 dark:text-slate-300">Confirm Password <span className="text-red-500">*</span></label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  disabled={loading}
                  placeholder="Confirm your password"
                  required
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl px-4 py-3 pr-12 outline-none focus:border-violet-500 transition disabled:opacity-50"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  disabled={loading}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-violet-600 dark:hover:text-violet-400 disabled:opacity-50 cursor-pointer"
                >
                  {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Skills I Can Teach */}
            <div>
              <label className="block mb-2 text-sm text-slate-600 dark:text-slate-300">Skills I Can Teach</label>
              <input
                type="text"
                name="skillsToTeach"
                value={formData.skillsToTeach}
                onChange={handleChange}
                disabled={loading}
                placeholder="e.g. React, Java, UI/UX"
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl px-4 py-3 outline-none focus:border-violet-500 transition disabled:opacity-50"
              />
            </div>

            {/* Skills I Want to Learn */}
            <div>
              <label className="block mb-2 text-sm text-slate-600 dark:text-slate-300">Skills I Want to Learn</label>
              <input
                type="text"
                name="skillsToLearn"
                value={formData.skillsToLearn}
                onChange={handleChange}
                disabled={loading}
                placeholder="e.g. Machine Learning, Node.js"
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl px-4 py-3 outline-none focus:border-violet-500 transition disabled:opacity-50"
              />
            </div>

            {/* Register Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-violet-600 hover:bg-violet-700 disabled:bg-violet-800/50 text-white transition py-3 rounded-xl font-semibold flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer shadow-md shadow-violet-600/10"
            >
              <UserPlus size={20} />
              {loading ? "Creating Account..." : "Create Account"}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center my-8">
            <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700"></div>
            <span className="px-4 text-slate-400 text-sm font-medium">OR</span>
            <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700"></div>
          </div>

          {/* Login Link */}
          <p className="text-center text-slate-500 dark:text-slate-400">
            Already have an account?{" "}
            <Link to="/login" className="text-violet-600 dark:text-violet-400 hover:text-violet-700 dark:hover:text-violet-300 font-semibold">
              Login
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
};

export default Register;