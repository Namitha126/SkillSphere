import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";


const MainLayout = () => {
  return (
    // 'flex-col' ensures components stack vertically
    // 'min-h-screen' ensures the background fills the viewport
    <div className="flex flex-col min-h-screen bg-white dark:bg-slate-950 transition-colors duration-200">
      <Navbar />

      {/* 'flex-grow' ensures this area takes up all available space between nav and footer */}
      <main className="flex-grow w-full">
        <Outlet />
      </main>

     
    </div>
  );
};

export default MainLayout;