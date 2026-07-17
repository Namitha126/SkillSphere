import { Link, NavLink, useNavigate } from "react-router-dom"; // Added useNavigate
import { useTheme } from "../context/ThemeContext"; 
import { Sun, Moon, LogOut, GraduationCap } from "lucide-react"; // Added LogOut

const Navbar = () => {
  const { darkMode, setDarkMode } = useTheme(); 
  const navigate = useNavigate();
  
  const user = JSON.parse(localStorage.getItem('user'));
  const isAuthenticated = !!(user && user.token);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
    window.location.reload(); // Refresh to update Auth state
  };

  const navLinkStyle = ({ isActive }) =>
    isActive
      ? "text-violet-600 dark:text-violet-400 font-semibold"
      : "text-slate-600 dark:text-slate-300 hover:text-violet-600 dark:hover:text-violet-400 transition duration-300";

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-slate-950/80 backdrop-blur-lg border-b border-slate-200 dark:border-slate-800 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">

      {/* Logo */}
<Link
  to="/"
  className="flex items-center gap-3 group"
>
  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-purple-700 shadow-lg shadow-violet-500/30 transition-transform duration-300 group-hover:scale-105">
    <GraduationCap className="text-white" size={22} />
  </div>

  <div>
    <h1 className="text-2xl font-extrabold tracking-tight leading-none">
      <span className="text-violet-600 dark:text-violet-400">
        Skill
      </span>
      <span className="text-slate-900 dark:text-white">
        Sphere
      </span>
    </h1>
  </div>
</Link>

        {/* Middle Navigation */}
       <div className="hidden md:flex items-center gap-8 text-[15px]">

{!isAuthenticated ? (
  <>
    <NavLink to="/" className={navLinkStyle}>Home</NavLink>

    <NavLink to="/browse" className={navLinkStyle}>
      Browse Skills
    </NavLink>

    <NavLink to="/about" className={navLinkStyle}>
      About
    </NavLink>

    <NavLink to="/contact" className={navLinkStyle}>
      Contact
    </NavLink>
  </>
) : (
  <>
    <NavLink to="/dashboard" className={navLinkStyle}>
      Dashboard
    </NavLink>
    <NavLink to="/profile" className={navLinkStyle}>
      Profile
    </NavLink>

    <NavLink to="/browse" className={navLinkStyle}>
      Browse Skills
    </NavLink>

    <NavLink to="/requests" className={navLinkStyle}>
      My Requests
    </NavLink>

    <NavLink to="/discussions" className={navLinkStyle}>
        Discussions
    </NavLink>

    <NavLink to="/settings" className={navLinkStyle}>
      Settings
    </NavLink>
  </>
)}

</div>

        {/* Right Buttons */}
        <div className="hidden md:flex items-center gap-5">
          {!isAuthenticated ? (
            <>
              <NavLink to="/login" className="text-slate-600 dark:text-slate-300 hover:text-violet-600 font-medium">Login</NavLink>
              <Link to="/register" className="bg-violet-600 hover:bg-violet-700 text-white px-5 py-2.5 rounded-xl font-semibold transition duration-300">
                Sign Up
              </Link>
            </>
          ) : (
            <>
              {/* Profile Avatar */}
             <div className="flex items-center gap-4">

<Link
    to="/profile"
    className="flex items-center justify-center w-10 h-10 rounded-full bg-violet-600 text-white font-bold"
>
    {user?.name?.charAt(0).toUpperCase()}
</Link>

<button
    onClick={handleLogout}
    className="text-red-500 hover:text-red-600"
>
    <LogOut size={20}/>
</button>

</div>
            </>
          )}

          {/* Theme Button */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition duration-200"
            aria-label="Toggle Theme"
          >
            {darkMode ? <Sun size={18} className="text-yellow-400" /> : <Moon size={18} />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;