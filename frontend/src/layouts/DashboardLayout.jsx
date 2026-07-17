import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar"; // Adjust the path if needed

const DashboardLayout = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-white transition-colors duration-200">
      {/* Top Navbar */}
      <Navbar />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;