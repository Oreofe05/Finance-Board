import { ChevronLeft } from "lucide-react";

import navigation from "../../data/navigation";
import NavItem from "./NavItem";

const Sidebar = ({ collapsed, toggleSidebar }) => {
  return (
    <aside
      className={`
        hidden lg:flex
        flex-col
        bg-[#111113]
        border-r
        border-white/5
        transition-all
        duration-300
        ${collapsed ? "w-20" : "w-72"}
      `}
    >
      <div className="flex h-20 items-center justify-between px-6">
        {!collapsed && (
          <div>
            <h1 className="text-xl font-bold tracking-tight">
              FinSight
            </h1>

            <p className="text-xs text-zinc-500">
              Financial Intelligence
            </p>
          </div>
        )}

        <button
          onClick={toggleSidebar}
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-800 transition hover:bg-zinc-700"
        >
          <ChevronLeft
            size={18}
            className={collapsed ? "rotate-180 transition" : "transition"}
          />
        </button>
      </div>

      <nav className="mt-8 flex-1 space-y-2 px-4">
        {navigation.map((item) => (
          <NavItem
            key={item.id}
            item={item}
            collapsed={collapsed}
          />
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;