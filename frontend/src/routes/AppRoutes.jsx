import { Routes, Route } from "react-router-dom";

// Layout Imports
import MainLayout from "../layouts/MainLayout";
import DashboardLayout from "../layouts/DashboardLayout";

// Component Security Imports
import ProtectedRoute from "../components/ProtectedRoute";

// Public Page Imports
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import ForgotPassword from "../pages/ForgotPassword"; // <-- Added
import BrowseSkills from "../pages/BrowseSkills";
import SkillDetails from "../pages/SkillDetails";
import AboutUs from "../pages/AboutUs";
import ContactUs from "../pages/ContactUs";
import Discussions from "../pages/Discussions";


// Private Dashboard Page Imports
import Dashboard from "../pages/Dashboard";
import Profile from "../pages/Profile";
import MyRequests from "../pages/MyRequests";
import Notifications from "../pages/Notifications";
import Settings from "../pages/Settings";
import AddSkill from "../pages/AddSkill";

const AppRoutes = () => {
  return (
    <Routes>
      {/* PUBLIC ROUTES */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} /> {/* Added */}
        <Route path="/browse" element={<BrowseSkills />} />
        <Route path="/skill/:id" element={<SkillDetails />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/createSkill" element={<AddSkill />} />
      </Route>

      {/* PROTECTED ROUTES */}
      <Route
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/requests" element={<MyRequests />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/discussions" element={<Discussions />} />
      </Route>

      {/* 404 PAGE */}
    
    </Routes>
  );
};

export default AppRoutes;