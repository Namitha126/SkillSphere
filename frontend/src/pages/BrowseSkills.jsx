import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import requestService from "../services/requestService";
import { Search, Star, Users, Brain, Sparkles, Heart, Send } from "lucide-react"; 
import skillService from "../services/skillService";
import { FaReact, FaJava, FaPython, FaNodeJs, FaGitAlt, FaCss3Alt } from "react-icons/fa";
import { SiJavascript, SiTailwindcss, SiBootstrap, SiHtml5, SiExpress, SiMongodb, SiMysql, SiPostgresql, SiFigma, SiGithub, SiCplusplus } from "react-icons/si";

const iconMap = {
  react: <FaReact className="text-cyan-400" size={48} />,
  html: <SiHtml5 className="text-orange-500" size={48} />,
  css: <FaCss3Alt className="text-blue-500" size={48} />,
  javascript: <SiJavascript className="text-yellow-400" size={48} />,
  tailwindcss: <SiTailwindcss className="text-sky-400" size={48} />,
  bootstrap: <SiBootstrap className="text-violet-500" size={48} />,
  java: <FaJava className="text-orange-600" size={48} />,
  python: <FaPython className="text-yellow-500" size={48} />,
  cplusplus: <SiCplusplus className="text-blue-400" size={48} />,
  nodejs: <FaNodeJs className="text-green-500" size={48} />,
  express: <SiExpress className="text-slate-600 dark:text-gray-300" size={48} />,
  mongodb: <SiMongodb className="text-green-400" size={48} />,
  mysql: <SiMysql className="text-blue-500" size={48} />,
  postgresql: <SiPostgresql className="text-sky-500" size={48} />,
  uiux: <SiFigma className="text-pink-500" size={48} />,
  git: <FaGitAlt className="text-orange-500" size={48} />,
  github: <SiGithub className="text-slate-900 dark:text-white" size={48} />,
  machinelearning: <Brain className="text-orange-400" size={48} />,
};

const categories = ["All", "Frontend", "Backend", "Programming", "Database", "Design", "Tools", "AI/ML"];

const BrowseSkills = () => {
  const [searchParams, setSearchParams] = useSearchParams(); 
  const navigate = useNavigate(); 
  const [skills, setSkills] = useState([]); 
  const [preferredSkills, setPreferredSkills] = useState([]);
  const [wishlist, setWishlist] = useState([]); 
  const [search, setSearch] = useState(searchParams.get("search") || ""); 
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [currentUserId, setCurrentUserId] = useState(null);
  useEffect(() => {
    const fetchSkillsData = async () => {
      try {
        const skillsRes = await API.get("/skills");
        const allSkills = skillsRes.data.data || [];
        setSkills(allSkills);

        const token = localStorage.getItem("token");
        const userSession = JSON.parse(localStorage.getItem('user') || "{}");
        const userId = userSession?._id || userSession?.id;
        setCurrentUserId(userId);

        if (token && userId) {
          try {
            const userRes = await API.get(`/users/${userId}`);
            setPreferredSkills(userRes.data?.learnSkills || []);
            setWishlist(userRes.data?.wishlist || []);
          } catch (err) { console.warn("User profile data not available."); }
        }
      } catch (error) { console.error("Error loading skills:", error); } 
      finally { setLoading(false); }
    };
    fetchSkillsData();
  }, []);

  const handleToggleWishlist = async (skillId) => {
    const token = localStorage.getItem("token");
    if (!token) return navigate("/login");

    const isAlreadyWishlisted = wishlist.includes(skillId);
    setWishlist(prev => isAlreadyWishlisted ? prev.filter(id => id !== skillId) : [...prev, skillId]);

    try {
      await API.post("/wishlist", { skillId });
    } catch (error) {
      if (error.response?.status === 401) { navigate("/login"); } 
      else {
        setWishlist(prev => isAlreadyWishlisted ? [...prev, skillId] : prev.filter(id => id !== skillId));
      }
    }
  };
 const handleDeleteSkill = async (skillId) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this skill?"
  );

  if (!confirmDelete) return;

  try {
    await skillService.deleteSkill(skillId);

    setSkills(prev =>
      prev.filter(skill => skill._id !== skillId)
    );

    alert("Skill deleted successfully!");

  } catch (error) {
    console.error("Error deleting skill:", error);
    alert("Failed to delete skill");
  }
};

   const filteredSkills = skills.filter((skill) => {
    if (!skill || !skill.title) return false;
    const matchesCategory = selectedCategory === "All" || skill.category === selectedCategory;
    const matchesSearch = skill.title.toLowerCase().includes(search.toLowerCase());
    
    return matchesCategory && matchesSearch;
  }).sort((a, b) => {
    const aMatch = preferredSkills.some(s => s.toLowerCase() === a.title.toLowerCase());
    const bMatch = preferredSkills.some(s => s.toLowerCase() === b.title.toLowerCase());
    return bMatch - aMatch;
  });

  if (loading) return <div className="p-10 text-center text-xl animate-pulse">Loading listings...</div>;

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 text-slate-900 dark:text-white">
      <h1 className="text-4xl font-bold">Browse Skills</h1>
      <p className="text-slate-500 dark:text-slate-400 mt-2">Discover, learn, and connect with talented mentors.</p>

      <div className="relative mt-8 max-w-xl">
        <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Search for a skill..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setSearchParams(e.target.value ? { search: e.target.value } : {}); }}
          className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl py-3 pl-12 pr-4 outline-none focus:border-violet-500"
        />
      </div>

      <div className="flex flex-wrap gap-4 mt-8">
        {categories.map((cat) => (
          <button key={cat} onClick={() => setSelectedCategory(cat)} className={`px-5 py-2 rounded-full font-semibold transition-all border ${selectedCategory === cat ? "bg-violet-600 border-violet-600 text-white" : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600"}`}>
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mt-10">
        {filteredSkills.map((skill) => {
          const isRecommended = preferredSkills.some(s => s.toLowerCase() === skill.title.toLowerCase());
          const isLiked = wishlist.includes(skill._id);

          return (
            <div key={skill._id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 hover:shadow-xl transition-all">
              {isRecommended && <div className="text-xs font-bold text-violet-600 mb-2 uppercase tracking-wider flex items-center gap-1"><Sparkles size={12} /> Your Goal</div>}
              <div className="flex justify-center mt-2">{iconMap[skill.iconKey?.toLowerCase()] || <Brain className="text-violet-500" size={48} />}</div>
              <h2 className="text-2xl font-bold text-center mt-5">{skill.title}</h2>
              <div className="flex justify-center mt-3"><span className="bg-violet-100 dark:bg-violet-900 text-violet-700 dark:text-violet-300 text-sm px-3 py-1 rounded-full">{skill.category}</span></div>
              <p className="text-slate-500 text-center mt-5 font-medium">Mentor: {skill.mentor?.name || "Expert"}</p>
              <div className="flex justify-between items-center mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200"><Star size={18} className="text-yellow-400 fill-yellow-400" /> <span className="font-bold">{skill.rating || 5.0}</span></div>
                <div className="flex items-center gap-2 text-slate-500"><Users size={18} /> <span className="text-sm">{skill.learners || 120} students</span></div>
              </div>
             <div className="mt-8 flex gap-3">

  <button 
    onClick={() => navigate(`/skill/${skill._id}`)}
    className="flex-1 border border-violet-300 dark:border-violet-500 text-violet-600 dark:text-violet-400 hover:bg-violet-600 hover:text-white px-7 py-3 rounded-xl transition duration-300 font-medium"
  >
    View Details
  </button>


  {(skill.mentor?._id === currentUserId) && (

    <button
      onClick={() => handleDeleteSkill(skill._id)}
      className="px-4 rounded-xl bg-red-100 text-red-600 hover:bg-red-600 hover:text-white transition"
    >
      Delete
    </button>

  )}


  <button 
    onClick={() => handleToggleWishlist(skill._id)} 
    className="px-4 rounded-xl bg-slate-100 dark:bg-slate-800"
  >
    <Heart 
      size={20} 
      className={isLiked ? "fill-rose-500 text-rose-500" : "text-slate-400"} 
    />
  </button>

</div>
            </div>
          );
        })}
      </div>

      <div className="mt-16 bg-gradient-to-r from-violet-600 to-purple-700 rounded-3xl p-10 text-white">
        <h2 className="text-4xl font-bold">Become a Mentor 🚀</h2>
        <p className="mt-5 max-w-3xl opacity-90">Share your knowledge with thousands of students, build your profile, and gain recognition.</p>
        <div className="mt-8 flex gap-4">
          <button onClick={() => navigate("/profile")} className="bg-white text-violet-700 font-bold px-7 py-3 rounded-xl">Become a Mentor</button>
          <button onClick={() => navigate("/dashboard")} className="bg-white/10 border border-white/20 font-bold px-7 py-3 rounded-xl">Back to Dashboard</button>
        </div>
      </div>
    </div>
  );
};

export default BrowseSkills;