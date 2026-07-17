import { Link, useNavigate } from "react-router-dom";
import heroImage from "../assets/pic.png";
import { FALLBACK_STATS } from "../utils/constants";
import {
  ArrowRight,
  Users,
  BookOpen,
  Handshake,
  Sparkles,
  Atom,
  Coffee,
  FileCode2,
  Palette,
  BrainCircuit,
  Cpu,
  CheckCircle2,
  Star,
  GraduationCap,
  Trophy,
} from "lucide-react";
const Home = () => {
  const navigate = useNavigate();
  const isLoggedIn = !!localStorage.getItem("token");
  const stats = {
    usersCount: FALLBACK_STATS.ACTIVE_STUDENTS || 1200,
    skillsCount: FALLBACK_STATS.TOTAL_SKILLS || 150,
    connectionsCount: FALLBACK_STATS.MENTORS_ONLINE || 450,
  };
  const featuredSkills = [
    { name: "React", icon: Atom },
    { name: "Java", icon: Coffee },
    { name: "Python", icon: FileCode2 },
    { name: "UI/UX", icon: Palette },
    { name: "DSA", icon: BrainCircuit },
    { name: "Machine Learning", icon: Cpu },
  ];
  return (
    <div className="relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-violet-500/20 blur-[120px]" />
      <div className="absolute top-1/2 -right-32 h-96 w-96 rounded-full bg-fuchsia-500/10 blur-[140px]" />
      <div className="relative max-w-7xl mx-auto px-6 text-slate-900 dark:text-white">
        {/* ================= HERO SECTION ================= */}
       <section className="py-8 lg:py-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Left Side */}
          <div>
            <h1 className="mt-4 text-5xl md:text-6xl xl:text-7xl font-extrabold leading-tight tracking-tight">
              Learn
              <br />
              <span className="text-violet-600 dark:text-violet-400">
                Share
              </span>
              <br />
              Grow Together
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
              SkillSphere connects passionate learners and mentors in one
              collaborative platform where students exchange real-world skills,
              build meaningful connections, and accelerate their learning
              journey together.
            </p>
            {/* Buttons */}
            <div className="mt-8 flex flex-wrap gap-5">
              <button
                onClick={() =>
                  navigate(isLoggedIn ? "/dashboard" : "/login")
                }
                className="group bg-violet-600 hover:bg-violet-700 text-white px-8 py-4 rounded-2xl font-semibold transition-all duration-300 shadow-lg shadow-violet-500/25 hover:scale-105 flex items-center gap-2"
              >
                Get Started
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition"
                />
              </button>
              <Link
                to="/browse"
                className="px-8 py-4 rounded-2xl border border-violet-300 dark:border-violet-700 text-violet-700 dark:text-violet-300 hover:bg-violet-600 hover:text-white transition-all duration-300 font-semibold"
              >
                Browse Skills
              </Link>
            </div>
               </div>
          {/* Right Side */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="absolute h-120 w-96 rounded-full bg-violet-500/10 blur-[120px]" />
            <img
  src={heroImage}
  alt="SkillSphere Hero"
  className="relative w-full max-w-[980px] object-contain"
/>
          </div>
        </section>
        {/* ================= STATS ================= */}
        <section className="pb-16">
          <div className="grid gap-8 md:grid-cols-3">
            {/* Students */}
            <div className="group rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-100 dark:bg-violet-900/30">
                <Users
                  className="text-violet-600 dark:text-violet-400"
                  size={34}
                />
              </div>
              <h2 className="mt-6 text-center text-5xl font-extrabold">
                {stats.usersCount}+
              </h2>
              <p className="mt-2 text-center font-semibold text-lg">
                Active Students
              </p>
              <p className="mt-3 text-center text-sm text-slate-500 dark:text-slate-400">
                Learning, mentoring and collaborating every day.
              </p>
            </div>
            {/* Skills */}
            <div className="group rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-100 dark:bg-violet-900/30">
                <BookOpen
                  className="text-violet-600 dark:text-violet-400"
                  size={34}
                />
              </div>
              <h2 className="mt-6 text-center text-5xl font-extrabold">
                {stats.skillsCount}+
              </h2>
              <p className="mt-2 text-center font-semibold text-lg">
                Skills Shared
              </p>
              <p className="mt-3 text-center text-sm text-slate-500 dark:text-slate-400">
                Covering programming, design, AI, communication and more.
              </p>
            </div>
            {/* Connections */}
            <div className="group rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-100 dark:bg-violet-900/30">
                <Handshake
                  className="text-violet-600 dark:text-violet-400"
                  size={34}
                />
              </div>
              <h2 className="mt-6 text-center text-5xl font-extrabold">
                {stats.connectionsCount}+
              </h2>
              <p className="mt-2 text-center font-semibold text-lg">
                Successful Connections
              </p>
              <p className="mt-3 text-center text-sm text-slate-500 dark:text-slate-400">
                Building a stronger learning community together.
              </p>
            </div>
     </div>
        </section>
                {/* ================= FEATURED SKILLS ================= */}
        <section className="py-16">
          <div className="text-center">
            <h2 className="mt-6 text-4xl md:text-5xl font-extrabold">
              Explore Featured Skills
            </h2>
            <p className="mt-5 max-w-2xl mx-auto text-lg text-slate-600 dark:text-slate-400 leading-8">
              Learn in-demand technologies from fellow students and mentors.
              Start with the most popular skills on SkillSphere.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {featuredSkills.map((skill) => {
              const Icon = skill.icon;
              return (
                <Link
                  key={skill.name}
                  to={`/browse?search=${skill.name}`}
                  className="group rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-7 text-center shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-100 dark:bg-violet-900/30 group-hover:bg-violet-600 transition">
                    <Icon
                      size={34}
                      className="text-violet-600 dark:text-violet-400 group-hover:text-white group-hover:scale-110 transition-all duration-300"
                    />
                  </div>
                  <h3 className="mt-5 font-bold text-lg">
                    {skill.name}
                  </h3>
                  <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                    Explore mentors
                  </p>
                </Link>
              );
            })}
          </div>
        </section>
        {/* ================= TRUSTED BY ================= */}
        <section className="py-16">
          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-12">
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-bold">
                Trusted by Students
              </h2>
              <p className="mt-4 text-slate-600 dark:text-slate-400">
                SkillSphere is designed for students who believe learning is
                better when knowledge is shared.
              </p>
            </div>
            <div className="mt-12 grid grid-cols-2 md:grid-cols-5 gap-6">
              {[
                "Programming",
                "Design",
                "AI & ML",
                "Public Speaking",
                "Career Prep",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 py-6 px-4 text-center shadow-sm hover:shadow-lg transition"
                >
                  <GraduationCap
                    size={30}
                    className="mx-auto text-violet-600 mb-3"
                  />
                  <p className="font-semibold">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* ================= TESTIMONIALS ================= */}
        <section className="py-16">
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300 px-4 py-2 text-sm font-semibold">
              <Star size={16} />
              Community Feedback
            </span>
            <h2 className="mt-6 text-4xl md:text-5xl font-extrabold">
              Loved by Students
            </h2>
            <p className="mt-5 text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Here's what learners say about their experience on SkillSphere.
            </p>
          </div>
          <div className="mt-12 grid md:grid-cols-3 gap-8">
            {/* Review 1 */}
            <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 shadow-sm hover:shadow-xl transition">
              <div className="flex gap-1 text-yellow-400 mb-5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} fill="currentColor" size={18} />
                ))}
              </div>
              <p className="leading-8 text-slate-600 dark:text-slate-300">
                "I found an amazing React mentor who helped me build my first
                MERN project. The community is incredibly supportive."
              </p>
              <div className="mt-8 flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-violet-100 dark:bg-violet-900 flex items-center justify-center font-bold text-violet-700">
                  A
                </div>
               <div>
                  <p className="font-semibold">Ananya</p>
                  <p className="text-sm text-slate-500">
                    Computer Science Student
                  </p>
                </div>
              </div>
            </div>
            {/* Review 2 */}
 
            <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 shadow-sm hover:shadow-xl transition">
              <div className="flex gap-1 text-yellow-400 mb-5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} fill="currentColor" size={18} />
                ))}
              </div>
              <p className="leading-8 text-slate-600 dark:text-slate-300">
                "Sharing Java and DSA with juniors helped me improve my own
                understanding while making new connections."
              </p>
              <div className="mt-8 flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-violet-100 dark:bg-violet-900 flex items-center justify-center font-bold text-violet-700">
                  R
                </div>
                <div>
                  <p className="font-semibold">Rahul</p>
                  <p className="text-sm text-slate-500">
                    Final Year Student
                  </p>
                </div>
              </div>
            </div>
    <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 shadow-sm hover:shadow-xl transition">
              <div className="flex gap-1 text-yellow-400 mb-5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} fill="currentColor" size={18} />
                ))}
              </div>
              <p className="leading-8 text-slate-600 dark:text-slate-300">
                "The skill recommendations and friendly interface make learning
                enjoyable. It feels like a real student community."
              </p>
              <div className="mt-8 flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-violet-100 dark:bg-violet-900 flex items-center justify-center font-bold text-violet-700">
                  S
                </div>
                <div>
                  <p className="font-semibold">Sneha</p>
                  <p className="text-sm text-slate-500">
                    UI/UX Enthusiast
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
                {/* ================= HOW IT WORKS ================= */}
        <section className="py-16">
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300 px-4 py-2 text-sm font-semibold">
              <Sparkles size={16} />
              Simple Process
            </span>
            <h2 className="mt-6 text-4xl md:text-5xl font-extrabold">
              How SkillSphere Works
            </h2>
            <p className="mt-5 max-w-2xl mx-auto text-lg text-slate-600 dark:text-slate-400 leading-8">
              Start your learning journey in just three simple steps and become
              part of a growing community of learners and mentors.
            </p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {/* Step 1 */}
            <div className="group rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-violet-600 text-white text-2xl font-bold mb-6">
                1
              </div>
              <h3 className="text-2xl font-bold">
                Create Your Profile
              </h3>
              <p className="mt-4 leading-8 text-slate-600 dark:text-slate-400">
                Build your profile, showcase your interests, and list the skills
                you can teach or the skills you want to learn.
              </p>
            </div>
            {/* Step 2 */}
            <div className="group rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-violet-600 text-white text-2xl font-bold mb-6">
                2
              </div>
              <h3 className="text-2xl font-bold">
                Connect & Learn
              </h3>
              <p className="mt-4 leading-8 text-slate-600 dark:text-slate-400">
                Discover skilled mentors and learners, send collaboration
                requests, and begin exchanging knowledge together.
              </p>
            </div>
            {/* Step 3 */}
            <div className="group rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-violet-600 text-white text-2xl font-bold mb-6">
                3
              </div>
              <h3 className="text-2xl font-bold">
                Grow Together
              </h3>
              <p className="mt-4 leading-8 text-slate-600 dark:text-slate-400">
                Improve your technical and soft skills, build meaningful
                connections, and become part of a thriving learning community.
              </p>
            </div>
          </div>
        </section>
        {/* ================= CALL TO ACTION ================= */}
        <section className="py-16">
          <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-r from-violet-600 via-purple-700 to-indigo-700 p-12 md:p-16 text-center shadow-2xl">
            {/* Decorative Glow */}
            <div className="absolute -top-16 -left-16 h-56 w-56 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-pink-400/20 blur-3xl" />
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur px-5 py-2 text-white font-medium">
                <Trophy size={18} />
                Join Our Growing Community
              </div>
              <h2 className="mt-8 text-4xl md:text-5xl font-extrabold text-white leading-tight">
                Ready to Level Up Your Skills?
              </h2>
              <p className="mt-6 max-w-2xl mx-auto text-lg leading-8 text-violet-100">
                Join thousands of students who are learning, teaching, and
                growing together through SkillSphere. Start your journey today
                and unlock new opportunities.
              </p>
              <div className="mt-10 flex flex-wrap justify-center gap-5">
                <Link
                  to={isLoggedIn ? "/profile" : "/register"}
                  className="group inline-flex items-center gap-2 rounded-2xl bg-white px-8 py-4 text-violet-700 font-bold shadow-lg transition-all duration-300 hover:scale-105 hover:bg-slate-100"
                >
                  {isLoggedIn ? "Go to Profile" : "Join SkillSphere"}
                  <ArrowRight
                    size={18}
                    className="group-hover:translate-x-1 transition"
                  />
                </Link>
                <Link
                  to="/browse"
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/40 px-8 py-4 text-white font-semibold hover:bg-white/10 transition-all duration-300"
                >
                  Explore Skills
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
 
export default Home;
 