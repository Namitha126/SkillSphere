import { useState, useEffect } from "react";
import API from "../services/api";
import { getNameInitials, formatSkillsList } from "../utils/helpers";
import { Link } from "react-router-dom";
import {
  MapPin,
  Mail,
  Phone,
  Pencil,
  Star,
  Users,
  BookOpen,
  X,
  Camera,
} from "lucide-react";

const Profile = () => {
  const [user, setUser] = useState({
    profileImage: "https://i.pravatar.cc/250?img=32",
    name: "",
    role: "",
    email: "",
    phone: "",
    city: "",
    about: "",
    teachSkills: [],
    learnSkills: [],
    rating: 0,
    skillsShared: 0,
    sessionsCompleted: 0,
  });

  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({});
  const fetchProfile = async () => {
  try {
    const userSession = JSON.parse(localStorage.getItem("user"));
    const userId =
      userSession?._id ||
      userSession?.id ||
      userSession?.user?._id;

    if (!userId) return;

    const response = await API.get(`/users/${userId}`);

    setUser(response.data);
    setFormData(response.data);
  } catch (error) {
    console.error(error);
  } finally {
    setLoading(false);
  }
};
  useEffect(() => {
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    try {
      const updatedPayload = {
        ...formData,
        teachSkills: typeof formData.teachSkills === "string"
          ? formData.teachSkills.split(",").map((s) => s.trim()).filter(Boolean)
          : formData.teachSkills,
        learnSkills: typeof formData.learnSkills === "string"
          ? formData.learnSkills.split(",").map((s) => s.trim()).filter(Boolean)
          : formData.learnSkills,
      };
      const response = await API.put("/users/profile", updatedPayload);
      await fetchProfile();
setIsEditing(false);
    } catch (error) {
      console.error("Error saving:", error);
    }
  };

  if (loading) {
    return <div className="min-h-screen bg-white dark:bg-slate-950 p-10 text-center animate-pulse">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 max-w-7xl mx-auto px-6 py-10 text-slate-900 dark:text-white transition-colors duration-200">
      <h1 className="text-4xl font-bold">My Profile</h1>
      <p className="text-slate-500 dark:text-slate-400 mt-2">Manage your profile and showcase your skills.</p>

      {isEditing && (
        <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50 p-4 backdrop-blur-xs">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center">
              <h2 className="text-3xl font-bold">Edit Profile</h2>
              <button onClick={() => setIsEditing(false)}><X /></button>
            </div>
            <div className="space-y-5 mt-8">
  {/* Name */}
  <div>
    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
    <input name="name" value={formData.name || ""} onChange={handleChange} className="w-full bg-slate-50 dark:bg-slate-950 p-3.5 border border-slate-200 dark:border-slate-800 rounded-xl" />
  </div>

  {/* Role */}
  <div>
    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Role</label>
    <input name="role" value={formData.role || ""} onChange={handleChange} className="w-full bg-slate-50 dark:bg-slate-950 p-3.5 border border-slate-200 dark:border-slate-800 rounded-xl" />
  </div>

  {/* Email */}
  <div>
    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Email</label>
    <input name="email" value={formData.email || ""} onChange={handleChange} className="w-full bg-slate-50 dark:bg-slate-950 p-3.5 border border-slate-200 dark:border-slate-800 rounded-xl" />
  </div>

  {/* Phone */}
  <div>
    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Phone</label>
    <input name="phone" value={formData.phone || ""} onChange={handleChange} className="w-full bg-slate-50 dark:bg-slate-950 p-3.5 border border-slate-200 dark:border-slate-800 rounded-xl" />
  </div>

  {/* City */}
  <div>
    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">City</label>
    <input name="city" value={formData.city || ""} onChange={handleChange} className="w-full bg-slate-50 dark:bg-slate-950 p-3.5 border border-slate-200 dark:border-slate-800 rounded-xl" />
  </div>

  {/* About */}
  <div>
    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">About</label>
    <textarea name="about" value={formData.about || ""} onChange={handleChange} className="w-full bg-slate-50 dark:bg-slate-950 p-3.5 border border-slate-200 dark:border-slate-800 rounded-xl" />
  </div>

  {/* Teach Skills */}
  <div>
    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Skills to Teach</label>
    <input name="teachSkills" value={formData.teachSkills || ""} onChange={handleChange} className="w-full bg-slate-50 dark:bg-slate-950 p-3.5 border border-slate-200 dark:border-slate-800 rounded-xl" />
  </div>

  {/* Learn Skills */}
  <div>
    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Skills to Learn</label>
    <input name="learnSkills" value={formData.learnSkills || ""} onChange={handleChange} className="w-full bg-slate-50 dark:bg-slate-950 p-3.5 border border-slate-200 dark:border-slate-800 rounded-xl" />
  </div>

  <button onClick={handleSave} className="w-full bg-violet-600 text-white py-3.5 rounded-xl font-semibold hover:bg-violet-700 transition">Save Changes</button>
</div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-10">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 h-fit shadow-sm">
          <div className="flex flex-col items-center">
            <div className="w-36 h-36 rounded-full bg-violet-700 text-white flex items-center justify-center text-5xl font-bold">{user.name?.charAt(0)}</div>
            <h2 className="text-3xl font-bold mt-6">{user.name}</h2>
            <p className="text-violet-600 dark:text-violet-400 mt-2 font-medium">{user.role}</p>
            <div className="mt-8 space-y-4 w-full pt-6 border-t border-slate-100 dark:border-slate-800/60">
              <div className="flex items-center gap-3"><Mail className="text-violet-600" />{user.email}</div>
              <div className="flex items-center gap-3"><Phone className="text-violet-600" />{user.phone}</div>
              <div className="flex items-center gap-3"><MapPin className="text-violet-600" />{user.city}</div>
            </div>
            <button onClick={() => { setFormData({...user, teachSkills: user.teachSkills?.join(", "), learnSkills: user.learnSkills?.join(", ")}); setIsEditing(true); }} className="mt-8 w-full bg-violet-600 text-white py-3 rounded-xl font-semibold">Edit Profile</button>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-sm">
            <h2 className="text-2xl font-bold mb-5">About Me</h2>
            <p className="text-slate-600 dark:text-slate-400 leading-8">{user.about}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-sm">
              <h2 className="text-2xl font-bold mb-6">Skills I Teach</h2>
              <div className="flex flex-wrap gap-3">{user.teachSkills?.map(s => <span key={s} className="bg-violet-100 dark:bg-violet-600/20 text-violet-700 dark:text-violet-300 px-4 py-2 rounded-full text-sm">{s}</span>)}</div>
            </div>
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-sm">
              <h2 className="text-2xl font-bold mb-6">Skills I Want to Learn</h2>
              <div className="flex flex-wrap gap-3">{user.learnSkills?.map(s => <span key={s} className="bg-violet-100 dark:bg-violet-600/20 text-violet-700 dark:text-violet-300 px-4 py-2 rounded-full text-sm">{s}</span>)}</div>
            </div>
          </div>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-sm">
            <h2 className="text-2xl font-bold mb-8">Profile Statistics</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="bg-slate-50 dark:bg-slate-800/50 p-6 text-center rounded-2xl"><Star className="mx-auto text-yellow-400 mb-4" /><h3>{user.rating}</h3><p>Rating</p></div>
              <div className="bg-slate-50 dark:bg-slate-800/50 p-6 text-center rounded-2xl"><BookOpen className="mx-auto text-violet-600 mb-4" /><h3>{user.skillsShared}</h3><p>Skills Shared</p></div>
              <div className="bg-slate-50 dark:bg-slate-800/50 p-6 text-center rounded-2xl"><Users className="mx-auto text-emerald-600 mb-4" /><h3>{user.sessionsCompleted}</h3><p>Sessions</p></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;