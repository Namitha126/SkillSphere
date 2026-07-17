import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  BookOpen,
  ClipboardList,
  Users,
  ArrowRight,
} from "lucide-react";
import API from "../services/api";
import requestService from "../services/requestService";
import { formatDate, truncateText } from "../utils/helpers";

const Dashboard = () => {
  const [profile, setProfile] = useState(null);
 const [stats, setStats] = useState({
  skillsShared: 0,
  skillsDesired: 0,
  pending: 0,
  accepted: 0,
  rejected: 0,
  completed: 0,
});
  const [recentActivities, setRecentActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const userSession = JSON.parse(localStorage.getItem('user'));
        const userId = userSession?._id || userSession?.id || userSession?.user?._id;

        if (!userId) {
          setLoading(false);
          return;
        }

        const [profileRes, requestsRes] = await Promise.allSettled([
          API.get(`/users/${userId}`),
          requestService.getMyRequests()
        ]);

        if (profileRes.status === "fulfilled") {
          setProfile(profileRes.value.data);
        }
        
        if (requestsRes.status === "fulfilled" && requestsRes.value) {
          const requestsData = Array.isArray(requestsRes.value) 
            ? requestsRes.value 
            : (requestsRes.value.data || []);

          const pending = requestsData.filter(
  (req) => req.status === "pending"
).length;

const accepted = requestsData.filter(
  (req) => req.status === "accepted"
).length;

const rejected = requestsData.filter(
  (req) => req.status === "rejected"
).length;

const completed = requestsData.filter(
  (req) => req.status === "completed"
).length;

setStats({
  skillsShared:
    profileRes.status === "fulfilled"
      ? (profileRes.value.data?.teachSkills?.length ||
         profileRes.value.data?.skillsToTeach?.length ||
         0)
      : 0,

  skillsDesired:
    profileRes.status === "fulfilled"
      ? (profileRes.value.data?.learnSkills?.length ||
         profileRes.value.data?.skillsToLearn?.length ||
         0)
      : 0,

  pending,
  accepted,
  rejected,
  completed,
});
          if (requestsData.length > 0) {
            const mappedActivities = requestsData.slice(0, 3).map((req, index) => ({
              id: req._id || index,
              title: `Swap Request Update`,
              desc: `Request for skill swap is currently ${req.status}.`,
              createdAt: req.createdAt,
              time: "Recent"
            }));
            setRecentActivities(mappedActivities);
          } else {
            setRecentActivities([
              { id: 1, title: "React Session Accepted", desc: "Alex accepted your React mentoring request.", time: "2h ago" },
              { id: 2, title: "Java Workshop Added", desc: "A new Java workshop is available.", time: "Yesterday" },
              { id: 3, title: "Python Mentor Joined", desc: "Explore new Python learning opportunities.", time: "2 days ago" }
            ]);
          }
        }
      } catch (err) {
        console.error("Could not sync real-time dashboard updates:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  return (
    // Applied theme wrapper
    <div className="min-h-screen bg-white dark:bg-slate-950 p-4 transition-colors duration-200">
      <div className="max-w-7xl mx-auto text-slate-900 dark:text-white">
        {/* Welcome Banner */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold">
            Welcome Back, {profile?.name || profile?.username || "Learner"}👋
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2">
            Here's what's happening in your learning journey today.
          </p>
        </div>

        {/* Stats Cards */}
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">

  <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
    <BookOpen className="text-violet-600 mb-3" size={34} />
    <h2 className="text-3xl font-bold">{stats.skillsShared}</h2>
    <p className="text-slate-500 mt-2">Skills Shared</p>
  </div>

  <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
    <Users className="text-blue-600 mb-3" size={34} />
    <h2 className="text-3xl font-bold">{stats.skillsDesired}</h2>
    <p className="text-slate-500 mt-2">Skills Desired</p>
  </div>

  <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
    <ClipboardList className="text-yellow-500 mb-3" size={34} />
    <h2 className="text-3xl font-bold">{stats.pending}</h2>
    <p className="text-slate-500 mt-2">Pending</p>
  </div>

  <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
    <ClipboardList className="text-green-600 mb-3" size={34} />
    <h2 className="text-3xl font-bold">{stats.accepted}</h2>
    <p className="text-slate-500 mt-2">Accepted</p>
  </div>

  <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
    <ClipboardList className="text-red-600 mb-3" size={34} />
    <h2 className="text-3xl font-bold">{stats.rejected}</h2>
    <p className="text-slate-500 mt-2">Rejected</p>
  </div>

  <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
    <ClipboardList className="text-emerald-600 mb-3" size={34} />
    <h2 className="text-3xl font-bold">{stats.completed}</h2>
    <p className="text-slate-500 mt-2">Completed</p>
  </div>

</div>
        {/* Recent Activity & Recommended Skills */}
        <div className="grid lg:grid-cols-2 gap-8 mt-10">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm transition-colors duration-200">
            <h2 className="text-2xl font-semibold mb-6">Recent Activity</h2>
            <div className="space-y-5">
              {recentActivities.length > 0 ? (
                recentActivities.map((activity, index) => (
                  <div key={activity.id || index} className={`flex justify-between items-center ${index !== recentActivities.length - 1 ? "border-b border-slate-100 dark:border-slate-800 pb-4" : ""}`}>
                    <div>
                      <h3 className="font-medium">{activity.title}</h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{truncateText(activity.message || activity.desc, 80)}</p>
                    </div>
                    <span className="text-xs text-slate-400 dark:text-slate-500 shrink-0 ml-4 font-medium">
                      {activity.createdAt ? formatDate(activity.createdAt) : activity.time}
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-slate-400 dark:text-slate-500 text-sm py-4">No recent activity found.</p>
              )}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm transition-colors duration-200">
            <h2 className="text-2xl font-semibold mb-6">Recommended Skills</h2>
            <div className="grid grid-cols-2 gap-4">
              {["React", "Node.js", "Java", "Python", "UI/UX", "Machine Learning", "MongoDB", "DSA"].map((skill) => (
                <Link key={skill} to={`/browse?search=${skill}`} className="bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl py-4 text-center hover:bg-violet-600 hover:text-white transition cursor-pointer font-medium block shadow-sm">
                  {skill}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions Control Strip */}
        <div className="mt-10 bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm transition-colors duration-200">
          <h2 className="text-2xl font-semibold mb-6">Quick Actions</h2>
          <div className="flex flex-wrap gap-4">

  <Link
    to="/browse"
    className="bg-violet-600 hover:bg-violet-700 text-white transition px-6 py-3 rounded-xl font-semibold flex items-center gap-2 shadow-md"
  >
    Browse Skills
    <ArrowRight size={18} />
  </Link>

  <Link
    to="/createSkill"
    className="bg-emerald-600 hover:bg-emerald-700 text-white transition px-6 py-3 rounded-xl font-semibold shadow-md"
  >
    + Create Skill
  </Link>

  <Link
    to="/profile"
    className="bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition px-6 py-3 rounded-xl font-semibold"
  >
    Edit Profile
  </Link>

  <Link
    to="/requests"
    className="bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition px-6 py-3 rounded-xl font-semibold"
  >
    View Requests
  </Link>

</div>
        </div>

        {/* Hero CTA Callout banner */}
        <div className="mt-10 bg-gradient-to-r from-violet-600 via-purple-700 to-purple-900 rounded-2xl p-8 text-white shadow-xl">
          <h2 className="text-3xl font-bold">Continue Learning 🚀</h2>
          <p className="text-purple-100 mt-3 max-w-2xl leading-7">
            Keep exploring new technologies, connect with mentors, and become part of the growing SkillSphere community.
            Every skill you learn today becomes an opportunity tomorrow.
          </p>
          <Link to="/browse" className="inline-block mt-6 bg-white text-violet-700 px-6 py-3 rounded-xl font-bold hover:bg-slate-100 transition shadow-md">
            Explore Skills
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;