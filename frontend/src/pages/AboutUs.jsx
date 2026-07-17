import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext"; // ◄ Added theme support context hook

import {
  GraduationCap,
  Users,
  Target,
  Rocket,
  Lightbulb,
  Handshake,
} from "lucide-react";

const AboutUs = () => {
  const { darkMode } = useTheme(); // ◄ Track configuration metrics

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 text-slate-900 dark:text-white transition-colors duration-200">

      {/* Main Page Title Header Header */}
      <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white">
        About SkillSphere
      </h1>
      <p className="text-slate-500 dark:text-slate-400 mt-2">
        Connecting learners and mentors through collaborative skill sharing.
      </p>

      {/* Hero Visual Block */}
      <div className="mt-10 bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 dark:from-violet-700 dark:via-purple-700 dark:to-fuchsia-700 rounded-3xl p-10 shadow-xl shadow-violet-500/10">
        <h2 className="text-4xl md:text-5xl font-bold text-white">
          Learn. Teach. Grow.
        </h2>
        <p className="mt-6 text-lg leading-8 max-w-4xl text-violet-50">
          SkillSphere is a collaborative learning platform where people
          connect to exchange knowledge, develop new skills, and help
          each other grow through peer-to-peer mentoring.
        </p>
      </div>

      {/* Mission & Vision Matrix Layout Layout */}
      <div className="grid lg:grid-cols-2 gap-8 mt-10">

        {/* Mission */}
        <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 transition">
          <Target
            className="text-violet-600 dark:text-violet-400"
            size={40}
          />
          <h2 className="text-3xl font-bold mt-5 text-slate-900 dark:text-white">
            Our Mission
          </h2>
          <p className="text-slate-500 dark:text-slate-400 leading-8 mt-5">
            Our mission is to make learning accessible to everyone by
            creating a community where students, professionals, and
            enthusiasts can freely exchange knowledge, mentor one another,
            and grow together through meaningful collaboration.
          </p>
        </div>

        {/* Vision */}
        <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 transition">
          <Rocket
            className="text-fuchsia-600 dark:text-pink-400"
            size={40}
          />
          <h2 className="text-3xl font-bold mt-5 text-slate-900 dark:text-white">
            Our Vision
          </h2>
          <p className="text-slate-500 dark:text-slate-400 leading-8 mt-5">
            We envision a world where anyone can learn any skill directly
            from experienced mentors, breaking barriers to education and
            creating a global community driven by collaboration and lifelong
            learning.
          </p>
        </div>

      </div>

      {/* Why SkillSphere Elements */}
      <div className="mt-20">
        <h2 className="text-4xl font-bold text-center text-slate-900 dark:text-white">
          Why Choose SkillSphere?
        </h2>
        <p className="text-slate-500 dark:text-slate-400 text-center mt-3">
          Everything you need to learn, teach and connect.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 mt-12">
          
          <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 hover:border-violet-500 dark:hover:border-violet-500 transition-all duration-300">
            <GraduationCap className="text-violet-600 dark:text-violet-400" size={42} />
            <h3 className="text-2xl font-bold mt-5 text-slate-900 dark:text-white">Learn Skills</h3>
            <p className="text-slate-500 dark:text-slate-400 mt-4 leading-7">
              Discover new technologies and gain practical knowledge from experienced mentors.
            </p>
          </div>

          <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 hover:border-violet-500 dark:hover:border-violet-500 transition-all duration-300">
            <Users className="text-cyan-600 dark:text-cyan-400" size={42} />
            <h3 className="text-2xl font-bold mt-5 text-slate-900 dark:text-white">Connect</h3>
            <p className="text-slate-500 dark:text-slate-400 mt-4 leading-7">
              Build meaningful relationships with learners and mentors from different backgrounds.
            </p>
          </div>

          <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 hover:border-violet-500 dark:hover:border-violet-500 transition-all duration-300">
            <Lightbulb className="text-amber-500 dark:text-yellow-400" size={42} />
            <h3 className="text-2xl font-bold mt-5 text-slate-900 dark:text-white">Share Knowledge</h3>
            <p className="text-slate-500 dark:text-slate-400 mt-4 leading-7">
              Help others succeed by teaching your expertise and growing your reputation.
            </p>
          </div>

          <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 hover:border-violet-500 dark:hover:border-violet-500 transition-all duration-300">
            <Handshake className="text-emerald-600 dark:text-green-400" size={42} />
            <h3 className="text-2xl font-bold mt-5 text-slate-900 dark:text-white">Collaborate</h3>
            <p className="text-slate-500 dark:text-slate-400 mt-4 leading-7">
              Learn together through interactive mentoring sessions and community support.
            </p>
          </div>

        </div>
      </div>

      {/* How SkillSphere Works Process */}
      <div className="mt-20">
        <h2 className="text-4xl font-bold text-center text-slate-900 dark:text-white">
          How SkillSphere Works
        </h2>
        <p className="text-slate-500 dark:text-slate-400 text-center mt-3">
          Learning has never been this simple.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          
          <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 text-center transition">
            <div className="w-14 h-14 bg-violet-600 text-white rounded-full flex items-center justify-center mx-auto text-2xl font-bold shadow-md shadow-violet-600/20">
              1
            </div>
            <h3 className="text-2xl font-bold mt-6 text-slate-900 dark:text-white">Explore Skills</h3>
            <p className="text-slate-500 dark:text-slate-400 mt-4 leading-7">
              Browse a variety of skills and discover mentors who match your learning goals.
            </p>
          </div>

          <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 text-center transition">
            <div className="w-14 h-14 bg-violet-600 text-white rounded-full flex items-center justify-center mx-auto text-2xl font-bold shadow-md shadow-violet-600/20">
              2
            </div>
            <h3 className="text-2xl font-bold mt-6 text-slate-900 dark:text-white">Connect</h3>
            <p className="text-slate-500 dark:text-slate-400 mt-4 leading-7">
              Send mentoring requests, communicate with mentors, and schedule your learning sessions.
            </p>
          </div>

          <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 text-center transition">
            <div className="w-14 h-14 bg-violet-600 text-white rounded-full flex items-center justify-center mx-auto text-2xl font-bold shadow-md shadow-violet-600/20">
              3
            </div>
            <h3 className="text-2xl font-bold mt-6 text-slate-900 dark:text-white">Grow Together</h3>
            <p className="text-slate-500 dark:text-slate-400 mt-4 leading-7">
              Learn, teach, collaborate, and become part of a community that grows together.
            </p>
          </div>

        </div>
      </div>

      {/* Call To Action Banner */}
      <div className="mt-20 bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 dark:from-violet-700 dark:via-purple-700 dark:to-fuchsia-700 rounded-3xl p-10 text-center shadow-xl shadow-purple-500/5">
        <h2 className="text-4xl font-bold text-white">
          Ready to Start Your Journey?
        </h2>
        <p className="mt-5 max-w-3xl mx-auto leading-8 text-violet-50">
          Whether you want to master a new skill or help others grow,
          SkillSphere is the perfect place to connect, collaborate,
          and build your future.
        </p>

        <div className="flex flex-wrap justify-center gap-5 mt-8">
          <Link
            to="/browse"
            className="bg-white text-violet-700 px-8 py-3 rounded-xl font-semibold hover:bg-slate-100 transition shadow-md"
          >
            Browse Skills
          </Link>
          <Link
            to="/contact"
            className="bg-white text-violet-700 px-8 py-3 rounded-xl font-semibold hover:bg-slate-100 transition shadow-md"
          >
            Contact Us
          </Link>
        </div>
      </div>

    </div>
  );
};

export default AboutUs;