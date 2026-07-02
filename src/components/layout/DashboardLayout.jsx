import { Outlet } from "react-router-dom";

import Sidebar from "./Sidebar";
import Header from "./Header";
import MobileNav from "./MobileNav";
import MobileDrawer from "./MobileDrawer";

import useSidebar from "../../hooks/useSidebar";

const DashboardLayout = () => {
  const {
    collapsed,
    mobileOpen,
    toggleSidebar,
    toggleMobile,
    closeMobile,
  } = useSidebar();

  return (
    <>
      <MobileDrawer
        open={mobileOpen}
        close={closeMobile}
      />

      <div className="min-h-screen flex bg-[#111113] text-white">
        <Sidebar
          collapsed={collapsed}
          toggleSidebar={toggleSidebar}
        />

        <div className="flex-1 flex flex-col">
          <Header
            toggleMobile={toggleMobile}
          />

          <main className="flex-1 p-6 lg:p-8 pb-24 lg:pb-8 overflow-y-auto">
            <Outlet />
          </main>

          <MobileNav />
        </div>
      </div>
    </>
  );
};

export default DashboardLayout;