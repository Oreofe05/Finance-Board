import { Outlet } from "react-router-dom";

import Sidebar from "./Sidebar";
import Header from "./Header";
import MobileNav from "./MobileNav";

import useSidebar from "../../hooks/useSidebar";

const DashboardLayout = () => {
  const {
    collapsed,
    toggleSidebar,
    toggleMobile,
  } = useSidebar();

  return (
    <div className="min-h-screen bg-[#09090B] text-white flex">

      <Sidebar
        collapsed={collapsed}
        toggleSidebar={toggleSidebar}
      />

      <div className="flex-1 flex flex-col">

        <Header
          toggleMobile={toggleMobile}
        />

        <main className="flex-1 p-6 pb-24 lg:pb-6">

          <Outlet />

        </main>

        <MobileNav />

      </div>

    </div>
  );
};

export default DashboardLayout;