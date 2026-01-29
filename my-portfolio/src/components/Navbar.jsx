import { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-[95%] h-[60px] fixed top-4 left-1/2 -translate-x-1/2 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl shadow-2xl z-50">
      <div className="w-full h-full flex items-center justify-between px-6">         
        <h2 className="text-xl font-bold text-white cursor-pointer">
          TenTimes<span className="text-orange-500">Better</span>
        </h2>  

        {/* Desktop menu */}
        <ul className="hidden md:flex gap-8 text-sm font-medium text-orange-500">
          <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
          <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
          <li><a href="#projects" className="hover:text-white transition-colors">Projects</a></li>
          <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
        </ul>

        <button
          className="md:hidden text-white text-2xl p-2"
          onClick={() => setOpen(!open)}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`
          md:hidden overflow-hidden transition-all  duration-300 ease-in-out
          ${open ? "max-h-60 opacity-100 mt-4 py-3  mb-2" : "max-h-0 opacity-0"}
        `}
      >
        <ul className="flex items-left flex-col gap-8   backdrop-blur-md font-bold text-orange-500  ">
          <li><a href="#home" className="hover:text-orange-500 px-60 py-2 border-b border-white/10   shadow-2xl hover:text-orange-500/80 hover:border-orange-500/80" onClick={() => setOpen(false)}>Home</a></li>
          <li><a href="#about" className="hover:text-orange-500 px-60 py-2 border-b border-white/10 shadow-2xl hover:text-orange-500/80 hover:border-orange-500/80" onClick={() => setOpen(false)}>About</a></li>
          <li><a href="#projects" className="hover:text-orange-500 px-60 py-2 border-b border-white/10 shadow-2xl hover:text-orange-500/80 hover:border-orange-500/80" onClick={() => setOpen(false)}>Projects</a></li>
          <li><a href="#contact" className="hover:text-orange-500 px-60 py-2 border-b border-white/10 shadow-2xl hover:text-orange-500/80 hover:border-orange-500/80" onClick={() => setOpen(false)}>Contact</a></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;