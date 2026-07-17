import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import requestService from "../services/requestService";
import profimg from "../assets/profimg.png";
import {
  Star,
  Users,
  Clock,
  BookOpen,
  GraduationCap,
  ArrowLeft,
  Heart,
  Rocket,
  Share2,
  X
} from "lucide-react";
import { FaReact } from "react-icons/fa";

const SkillDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [skill, setSkill] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [requestMessage, setRequestMessage] = useState("");

  useEffect(() => {
    const fetchSkill = async () => {
      try {
        const response = await API.get(`/skills/${id}`);
        console.log("Full skill object:", response.data.data);
        setSkill(response.data.data);
      } catch (error) {
        console.error("Error fetching skill details:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchSkill();
  }, [id]);

  const handleSaveCourse = async () => {
    const token = localStorage.getItem("token");
    if (!token) return navigate("/login");
    
    try {
      await API.post("/wishlist", { skillId: id });
      alert("Course saved successfully!");
    } catch (error) {
      console.error("Error saving course:", error);
      alert("Failed to save course.");
    }
  };

const handleSendRequest = async (e) => {
  e.preventDefault();

 
const payload = {
  recipientId:  skill.user || skill.mentor?._id || skill.mentor,
  skillId: skill._id,
  message: requestMessage,
};

console.log("payload =", payload);
  const token = localStorage.getItem("token");
  if (!token) return navigate("/login");

  try {
    // This will now match the backend validation
    await requestService.createRequest(payload);
    
    alert("Request sent successfully!");
    setIsModalOpen(false);
    setRequestMessage("");
  } catch (error) {
    console.error("Backend error:", error.response?.data);
    alert(error.response?.data?.message || "Failed to send request.");
  }
};
  if (loading) return <div className="p-10 text-center text-xl">Loading course details...</div>;
  if (!skill) return <div className="p-10 text-center text-xl">Course not found.</div>;

 return (
  <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white flex transition-colors duration-200">
   

    <main className="flex-1 p-10">

      <Link
        to="/browse"
        className="inline-flex items-center gap-2 text-violet-600 dark:text-violet-400 hover:text-violet-700 mb-8 font-medium"
      >
        <ArrowLeft size={18} />
        Back to Browse Skills
      </Link>

      {/* Hero Card */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 shadow-sm">

        <div className="flex flex-col lg:flex-row gap-10 items-center">

          <div className="w-40 h-40 rounded-3xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
            <FaReact size={90} className="text-cyan-500" />
          </div>

          <div className="flex-1">

            <span className="bg-violet-100 dark:bg-violet-600/20 text-violet-700 dark:text-violet-300 px-4 py-2 rounded-full text-sm font-medium">
              {skill.category}
            </span>

            <h1 className="text-5xl font-bold mt-5">
              {skill.name}
            </h1>

            <p className="text-slate-600 dark:text-slate-400 mt-5 leading-8 max-w-3xl">
              {skill.description}
            </p>

            <div className="flex flex-wrap gap-8 mt-8 text-slate-700 dark:text-slate-300">

              <div className="flex items-center gap-2">
                <Star className="text-yellow-500 fill-yellow-500" />
                <span className="font-medium">
                  {skill.rating || 4.9} Reviews
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Users className="text-slate-500" />
                <span className="font-medium">
                  {skill.learners || 123} Students
                </span>
              </div>

            </div>

          </div>

        </div>

      </div>
   {/* ================= Mentor & Course Details ================= */}
<div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-10">

  {/* Mentor Card */}
  <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 shadow-sm">

    <div className="flex flex-col items-center text-center">

      <img
        src={profimg}
        alt="Mentor"
        className="w-28 h-28 rounded-full object-cover border-4 border-violet-600"
      />

    <h2 className="text-2xl font-bold mt-5">
  {skill.mentor?.name}
</h2>

      <span className="mt-2 px-4 py-1 rounded-full bg-green-100 text-green-700 text-sm font-medium">
        ✔ Verified Mentor
      </span>

    </div>

    {/* Mentor Stats */}
    <div className="grid grid-cols-2 gap-4 mt-8">

      <div className="bg-slate-100 dark:bg-slate-800 rounded-xl p-4 text-center">
        <h3 className="text-2xl font-bold text-violet-600">
          {skill.rating || "4.9"} ⭐
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Rating
        </p>
      </div>

      <div className="bg-slate-100 dark:bg-slate-800 rounded-xl p-4 text-center">
        <h3 className="text-2xl font-bold text-violet-600">
          {skill.learners || "120+"}
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Students
        </p>
      </div>

      <div className="bg-slate-100 dark:bg-slate-800 rounded-xl p-4 text-center">
        <h3 className="text-2xl font-bold text-violet-600">
          35
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Sessions
        </p>
      </div>

      <div className="bg-slate-100 dark:bg-slate-800 rounded-xl p-4 text-center">
        <h3 className="text-2xl font-bold text-green-600">
          95%
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Response Rate
        </p>
      </div>

    </div>

    {/* Mentor Information */}
    <div className="mt-8 space-y-4 border-t border-slate-200 dark:border-slate-700 pt-6">

      <div className="flex justify-between">
        <span className="text-slate-500">Experience</span>
        <span className="font-semibold">5+ Years</span>
      </div>

      <div className="flex justify-between">
        <span className="text-slate-500">Expertise</span>
        <span className="font-semibold">
          {skill.category}
        </span>
      </div>

      <div className="flex justify-between">
        <span className="text-slate-500">Availability</span>
        <span className="text-green-600 font-semibold">
          Available
        </span>
      </div>

      <div className="flex justify-between">
        <span className="text-slate-500">Response Time</span>
        <span className="font-semibold">
          Within 24 hrs
        </span>
      </div>

    </div>

  </div>

  {/* Course Details */}
  <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 shadow-sm">

    <h2 className="text-3xl font-bold mb-8">
      Course Details
    </h2>

    <div className="grid sm:grid-cols-2 gap-6">

      {[
        {
          icon: Clock,
          label: "Duration",
          val: "8 Weeks",
        },
        {
          icon: BookOpen,
          label: "Lessons",
          val: "25",
        },
        {
          icon: GraduationCap,
          label: "Level",
          val: skill.level || "Intermediate",
        },
        {
          icon: Users,
          label: "Category",
          val: skill.category,
        },
      ].map((info, idx) => (
        <div
          key={idx}
          className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-5"
        >
          <info.icon className="text-violet-600 mb-3" />

          <h3 className="font-semibold text-lg">
            {info.label}
          </h3>

          <p className="text-slate-600 dark:text-slate-400">
            {info.val}
          </p>
        </div>
      ))}
       <div className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-5">
    <Star className="text-violet-600 mb-3" />
    <h3 className="font-semibold">Rating</h3>
    <p>{skill.rating || "4.9"} / 5</p>
  </div>

  <div className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-5">
    <Clock className="text-violet-600 mb-3" />
    <h3 className="font-semibold">Language</h3>
    <p>English</p>
  </div>

 

    </div>
    <div className="mt-10">
  <h2 className="text-2xl font-bold mb-6">
    What You'll Learn
  </h2>

  <ul className="space-y-3">

    <li>✔ Build real-world projects</li>

    <li>✔ Understand core concepts clearly</li>

    <li>✔ Learn best practices used in industry</li>

    <li>✔ Gain hands-on experience</li>

    <li>✔ Improve problem-solving skills</li>

    <li>✔ Prepare for interviews</li>

  </ul>
</div>

  </div>

</div>
{/* ================= Action Buttons ================= */}
<div className="mt-10 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 shadow-sm">

  <h2 className="text-3xl font-bold">
    Ready to Start Learning?
  </h2>

  <p className="text-slate-500 dark:text-slate-400 mt-3">
    Send a request to the mentor and begin your learning journey.
  </p>

  <div className="flex flex-wrap gap-5 mt-8">

    <button
      onClick={() => setIsModalOpen(true)}
      className="bg-violet-600 hover:bg-violet-700 text-white px-8 py-4 rounded-xl font-semibold flex items-center gap-2 transition"
    >
      <Rocket size={18} />
      Request Session
    </button>

    <button
      onClick={handleSaveCourse}
      className="bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 px-8 py-4 rounded-xl font-medium flex items-center gap-2 transition"
    >
      <Heart size={18} />
      Save Course
    </button>

   

  </div>

</div>

</main>

{/* ================= Request Modal ================= */}
{isModalOpen && (
  <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">

    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 w-full max-w-lg shadow-2xl">

      <div className="flex justify-between items-center mb-6">

        <h2 className="text-2xl font-bold">
          Request Session
        </h2>

        <button
          onClick={() => setIsModalOpen(false)}
          className="text-slate-500 hover:text-slate-800 dark:hover:text-white"
        >
          <X size={24} />
        </button>

      </div>

      <form
        onSubmit={handleSendRequest}
        className="space-y-5"
      >

        <textarea
          className="w-full h-36 p-4 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-violet-600 outline-none"
          placeholder="Write a short message explaining why you want to learn this skill..."
          value={requestMessage}
          onChange={(e) => setRequestMessage(e.target.value)}
          required
        />

        <div className="flex gap-4">

          <button
            type="button"
            onClick={() => setIsModalOpen(false)}
            className="flex-1 py-3 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="flex-1 bg-violet-600 hover:bg-violet-700 text-white py-3 rounded-xl font-semibold transition"
          >
            Send Request
          </button>

        </div>

      </form>

    </div>

  </div>
)}

</div>
);
};

export default SkillDetails;

