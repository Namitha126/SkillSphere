import { useState, useEffect } from "react";
import {
  User,
  Bell,
  Lock,
  Shield,
  Moon,
  Save,
  Trash2,
} from "lucide-react";

const Settings = () => {
  const [loading, setLoading] = useState(false);
  const [settings, setSettings] = useState({
    notifications: true,
    emailUpdates: true,
    darkMode: false,
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  // Sync initial state with the actual DOM theme on load
  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setSettings((prev) => ({ ...prev, darkMode: isDark }));
  }, []);

  const handleToggle = async (key) => {
    // 1. Logic for Dark Mode specifically
    if (key === "darkMode") {
      const isDark = document.documentElement.classList.toggle("dark");
      localStorage.setItem("theme", isDark ? "dark" : "light");
      setSettings((prev) => ({ ...prev, darkMode: isDark }));
    } else {
      // 2. Logic for other settings
      setSettings((prev) => ({
        ...prev,
        [key]: !prev[key],
      }));
    }
  };

  const handlePasswordChange = (e) => {
    setPasswordData({
      ...passwordData,
      [e.target.name]: e.target.value,
    });
  };

  const handleDeleteAccount = async () => {
  const confirmation = window.confirm("Are you absolutely sure you want to delete your account? This action cannot be undone.");
  if (!confirmation) return;

  try {
    setLoading(true);
    const userData = JSON.parse(localStorage.getItem("user"));

    const response = await fetch("http://localhost:5000/api/v1/auth/delete-account", {
      method: "DELETE",
      headers: {
        "Authorization": `Bearer ${userData?.token}`
      }
    });

    if (response.ok) {
      localStorage.removeItem("user"); // Clear auth data
      alert("Account deleted successfully.");
      window.location.href = "/login"; // Redirect to login
    } else {
      alert("Failed to delete account.");
    }
  } catch (err) {
    console.error(err);
    alert("Server error. Please try again later.");
  } finally {
    setLoading(false);
  }
};

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (!passwordData.currentPassword || !passwordData.newPassword || !passwordData.confirmPassword) {
      alert("Please fill out all fields.");
      return;
    }
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert("New passwords do not match.");
      return;
    }
    try {
      setLoading(true);
      const userData = JSON.parse(localStorage.getItem("user"));
      
      const response = await fetch("http://localhost:5000/api/v1/auth/update-password", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${userData?.token}`
        },
        body: JSON.stringify({
          currentPassword: passwordData.currentPassword,
          newPassword: passwordData.newPassword,
        }),
      });

      const data = await response.json();
      if (response.ok) {
        alert("Password updated successfully.");
        setPasswordData({ currentPassword: "", newPassword: "", confirmPassword: "" });
      } else {
        alert(data.message || "Failed to update password.");
      }
    } catch (err) {
      console.error(err);
      alert("Server error. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 p-4 transition-colors duration-200">
      <div className="max-w-7xl mx-auto text-slate-900 dark:text-white">
        <h1 className="text-4xl font-bold">Settings</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2">
          Manage your account preferences and security.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-10">
          {/* Account Preferences */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-sm transition-colors duration-200">
            <div className="flex items-center gap-3 mb-8">
              <User className="text-violet-600 dark:text-violet-400" />
              <h2 className="text-2xl font-bold">Account Preferences</h2>
            </div>
            <div className="space-y-6">
              {["notifications", "emailUpdates", "darkMode"].map((key) => (
                <div key={key} className="flex justify-between items-center gap-4">
                  <div>
                    <h3 className="font-semibold text-slate-800 dark:text-slate-200">
                      {key === "notifications" ? "Push Notifications" : key === "emailUpdates" ? "Email Updates" : "Dark Mode"}
                    </h3>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                      {key === "notifications" ? "Receive notifications about mentoring requests." : key === "emailUpdates" ? "Receive important account updates by email." : "Toggle between dark and light theme."}
                    </p>
                  </div>
                  <button
                    onClick={() => handleToggle(key)}
                    className={`w-14 h-7 rounded-full transition shrink-0 relative cursor-pointer ${settings[key] ? "bg-violet-600" : "bg-slate-200 dark:bg-slate-700"}`}
                  >
                    <div className={`w-5 h-5 bg-white rounded-full shadow absolute top-1 transition-all duration-200 ${settings[key] ? "left-8" : "left-1"}`} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Security */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-sm transition-colors duration-200">
            <div className="flex items-center gap-3 mb-8">
              <Lock className="text-violet-600 dark:text-violet-400" />
              <h2 className="text-2xl font-bold">Security</h2>
            </div>
            <form onSubmit={handlePasswordSubmit} className="space-y-5">
              <input type="password" name="currentPassword" placeholder="Current Password" value={passwordData.currentPassword} onChange={handlePasswordChange} disabled={loading} required className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl px-4 py-3 outline-none focus:border-violet-500 transition" />
              <input type="password" name="newPassword" placeholder="New Password" value={passwordData.newPassword} onChange={handlePasswordChange} disabled={loading} required className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl px-4 py-3 outline-none focus:border-violet-500 transition" />
              <input type="password" name="confirmPassword" placeholder="Confirm New Password" value={passwordData.confirmPassword} onChange={handlePasswordChange} disabled={loading} required className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl px-4 py-3 outline-none focus:border-violet-500 transition" />
              <button type="submit" disabled={loading} className="w-full bg-violet-600 hover:bg-violet-700 text-white transition py-3 rounded-xl font-semibold flex justify-center items-center gap-2 cursor-pointer shadow-md shadow-violet-600/10">
                <Save size={18} /> {loading ? "Saving..." : "Save Password"}
              </button>
            </form>
          </div>
        </div>

        {/* Privacy & Account */}
        <div className="mt-10 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-sm transition-colors duration-200">
          <div className="flex items-center gap-3 mb-8">
            <Shield className="text-violet-600 dark:text-violet-400" />
            <h2 className="text-2xl font-bold">Privacy & Account</h2>
          </div>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h3 className="font-semibold text-slate-800 dark:text-slate-200">Delete Account</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Permanently remove your SkillSphere account and all associated data.</p>
            </div>
            <button onClick={handleDeleteAccount} disabled={loading} className="bg-red-600 hover:bg-red-700 text-white transition px-6 py-3 rounded-xl flex items-center gap-2 cursor-pointer shadow-md shadow-red-600/10">
              <Trash2 size={18} /> Delete
            </button>
          </div>
        </div>

        {/* Information Card */}
        <div className="mt-10 bg-gradient-to-r from-violet-600 via-purple-700 to-fuchsia-700 text-white rounded-3xl p-10 shadow-xl">
          <div className="flex items-center gap-3">
            <Moon size={32} />
            <h2 className="text-3xl font-bold">Personalize Your Experience</h2>
          </div>
          <p className="mt-5 text-purple-100 leading-8 max-w-3xl">
            Your preferences are unique to your account. Once the backend is connected, your settings will be securely saved and automatically restored whenever you sign in to SkillSphere.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">
            {[ { Icon: Bell, title: "Notifications", desc: "Choose how and when you receive updates." }, { Icon: Lock, title: "Security", desc: "Protect your account with a strong password." }, { Icon: Shield, title: "Privacy", desc: "You're always in control of your personal information." } ].map((item, idx) => (
              <div key={idx} className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/10">
                <item.Icon className="text-white mb-4" size={28} />
                <h3 className="font-semibold text-lg">{item.title}</h3>
                <p className="text-purple-100 text-sm mt-2">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;