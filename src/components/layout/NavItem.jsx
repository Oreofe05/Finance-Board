import { NavLink } from "react-router-dom";
import { cn } from "../../utils/cn";

const NavItem = ({ item, collapsed, onClick }) => {
  const Icon = item.icon;

  return (
    <NavLink
      to={item.path}
      onClick={onClick}
      className={({ isActive }) =>
        cn(
          "group flex items-center gap-4 rounded-2xl px-4 py-3 transition-all duration-300",
          "hover:bg-white/5",
          isActive &&
            "bg-gradient-to-r from-emerald-500/15 to-cyan-500/10 border border-emerald-500/20"
        )
      }
    >
      {({ isActive }) => (
        <>
          <Icon
            size={20}
            className={cn(
              "transition-colors",
              isActive ? "text-emerald-400" : "text-zinc-400"
            )}
          />

          {!collapsed && (
            <span
              className={cn(
                "font-medium transition-colors",
                isActive ? "text-white" : "text-zinc-400"
              )}
            >
              {item.title}
            </span>
          )}
        </>
      )}
    </NavLink>
  );
};

export default NavItem;