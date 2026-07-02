import { Menu, Bell, Search } from "lucide-react";

const Header = ({ toggleMobile }) => {
  return (
    <header
      className="
      sticky
      top-0
      z-40
      h-20
      border-b
      border-white/5
      bg-[#09090B]/80
      backdrop-blur-xl
      px-6
      flex
      items-center
      justify-between
      "
    >
      <div className="flex items-center gap-4">

        <button
          onClick={toggleMobile}
          className="lg:hidden"
        >
          <Menu />
        </button>

        <div className="hidden md:flex items-center gap-3 bg-zinc-900 rounded-xl px-4 py-2 w-96">

          <Search
            size={18}
            className="text-zinc-500"
          />

          <input
            placeholder="Search..."
            className="bg-transparent outline-none w-full"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">

        <button className="relative">
          <Bell />

          <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-emerald-400" />
        </button>

        <div className="h-11 w-11 rounded-full bg-gradient-to-br from-purple-500 to-cyan-400" />

      </div>
    </header>
  );
};

export default Header;