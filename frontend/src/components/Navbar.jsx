import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import { HiMiniBars3CenterLeft } from "react-icons/hi2";
import { IoClose, IoSearchOutline } from "react-icons/io5";
import logo from "../assets/pushtak-sangh-logo.svg";

// Minimal navigation relevant to the app
const navItems = [
  { label: "Home", to: "/" },
  { label: "Nearby", to: "/nearby" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-white/85 border-b">
      <div className="max-w-screen-2xl mx-auto px-4">
        <nav className="h-16 flex items-center justify-between">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <Link to="/" className="flex items-center gap-2">
              <img src={logo} alt="Pushtak Sangh" className="w-7 h-7" />
              <span className="font-semibold text-xl md:text-2xl tracking-tight">Pushtak Sangh</span>
            </Link>
          </div>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                className={({ isActive }) => `text-base ${isActive ? 'text-indigo-700 font-medium' : 'text-gray-700 hover:text-indigo-700'}`}
              >
                {n.label}
              </NavLink>
            ))}
            <div className="relative w-64">
              <IoSearchOutline className="absolute left-3 top-2.5 text-gray-500" />
              <input
                type="text"
                placeholder="Search donations..."
                className="w-full pl-9 pr-3 py-2 rounded-md bg-gray-100 focus:outline-none"
              />
            </div>
            <Link to="/donate" className="px-3 py-2 rounded-md bg-indigo-600 text-white text-sm">
              Donate a book
            </Link>
          </div>

          {/* Mobile actions */}
          <button className="md:hidden inline-flex items-center justify-center size-9 rounded-md border" onClick={() => setOpen(true)} aria-label="Open menu">
            <HiMiniBars3CenterLeft className="size-5" />
          </button>
        </nav>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/30" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-0 h-full w-80 max-w-[80%] bg-white shadow-xl p-4 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="font-semibold">Menu</span>
              <button className="inline-flex items-center justify-center size-8 rounded-md border" onClick={() => setOpen(false)} aria-label="Close menu">
                <IoClose className="size-5" />
              </button>
            </div>
            <div className="relative">
              <IoSearchOutline className="absolute left-3 top-2.5 text-gray-500" />
              <input
                type="text"
                placeholder="Search donations..."
                className="w-full pl-9 pr-3 py-2 rounded-md bg-gray-100 focus:outline-none"
              />
            </div>
            <div className="flex flex-col">
              {navItems.map((n) => (
                <NavLink
                  key={n.to}
                  to={n.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) => `px-2 py-2 rounded ${isActive ? 'bg-indigo-50 text-indigo-700' : 'hover:bg-gray-100'}`}
                >
                  {n.label}
                </NavLink>
              ))}
            </div>
            <Link to="/donate" onClick={() => setOpen(false)} className="mt-auto px-3 py-2 rounded-md bg-indigo-600 text-white text-sm text-center">
              Donate a book
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
