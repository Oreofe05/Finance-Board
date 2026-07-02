import { useState } from "react";

const useSidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleSidebar = () => {
    setCollapsed((prev) => !prev);
  };

  const toggleMobile = () => {
    setMobileOpen((prev) => !prev);
  };

  const closeMobile = () => {
    setMobileOpen(false);
  };

  return {
    collapsed,
    mobileOpen,
    toggleSidebar,
    toggleMobile,
    closeMobile,
  };
};

export default useSidebar;