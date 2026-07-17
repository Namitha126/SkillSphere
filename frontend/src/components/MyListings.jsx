import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import { Trash2, Edit3, PlusCircle } from "lucide-react";

const MyListings = () => {
  const [mySkills, setMySkills] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMySkills = async () => {
      try {
        // Fetches all skills and filters them on the client side
        // Alternatively, point this to a specific backend route like /api/v1/skills/me
        const response = await API.get("/skills");
        const user = JSON.parse(localStorage.getItem("user"));
        
        const filtered = response.data.data.filter(
          (skill) => skill.mentor === user._id
        );
        setMySkills(filtered);
      } catch (err) {
        console.error("Error fetching my listings:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchMySkills();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this listing?")) {
      try {
        await API.delete(`/skills/${id}`);
        setMySkills(mySkills.filter((s) => s._id !== id));
      } catch (err) {
        alert("Failed to delete.");
      }
    }
  };

  if (loading) return <div className="p-10 text-center">Loading your listings...</div>;

  return (
    <div className="max-w-7xl mx-auto p-10">
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-4xl font-bold">My Skill Listings</h1>
        <Link to="/add-skill" className="bg-violet-600 text-white px-6 py-3 rounded-xl flex items-center gap-2">
          <PlusCircle size={20} /> Add New Skill
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mySkills.map((skill) => (
          <div key={skill._id} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200">
            <h2 className="text-xl font-bold">{skill.name}</h2>
            <p className="text-slate-500 mt-2">{skill.description.substring(0, 80)}...</p>
            <div className="flex gap-3 mt-6">
              <button className="flex-1 bg-slate-100 dark:bg-slate-800 py-2 rounded-lg flex items-center justify-center gap-2">
                <Edit3 size={16} /> Edit
              </button>
              <button 
                onClick={() => handleDelete(skill._id)}
                className="px-4 bg-rose-100 text-rose-600 rounded-lg"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyListings;