import navigation from "../../data/navigation";
import NavItem from "./NavItem";

const MobileNav = () => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-white/5 bg-[#111113]/95 backdrop-blur-xl lg:hidden">
      <div className="grid grid-cols-4">
        {navigation.map((item) => (
          <div
            key={item.id}
            className="flex justify-center py-3"
          >
            <NavItem
              item={item}
              collapsed
            />
          </div>
        ))}
      </div>
    </nav>
  );
};

export default MobileNav;