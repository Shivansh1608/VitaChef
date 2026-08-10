import React from "react";
import { NavLink } from "react-router-dom";

const links = [
  { to: "/dashboard", label: "Dashboard", icon: "🏠" },
  { to: "/recipe-generator", label: "Recipe Generator", icon: "🍳" },
  { to: "/meal-planner", label: "Meal Planner", icon: "📅" },
  { to: "/grocery-list", label: "Grocery List", icon: "🛒" },
  { to: "/chatbot", label: "Nutrition Chatbot", icon: "💬" },
  { to: "/saved-recipes", label: "Saved Recipes", icon: "📖" },
];

const Sidebar = () => {
  return (
    <aside className="w-full border-b border-slate-800 bg-slate-950/95 sm:w-72 sm:border-r sm:border-b-0 sm:h-[calc(100vh-80px)] sm:sticky sm:top-[80px]">
      <div className="flex items-center gap-3 border-b border-slate-800/80 px-5 py-5 text-white">
        <span className="text-3xl">🥗</span>
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500">VitaChef</p>
          <p className="text-sm font-semibold text-white">Smart kitchen workspace</p>
        </div>
      </div>
      <nav className="flex flex-wrap gap-2 p-4 sm:flex-col sm:gap-2">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-3xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                isActive
                  ? "bg-gradient-to-r from-cyan-500/20 to-sky-500/10 text-cyan-100 shadow-[0_10px_30px_rgba(56,189,248,0.15)]"
                  : "text-slate-300 hover:bg-slate-900/80 hover:text-white"
              }`
            }
          >
            <span className="text-lg">{link.icon}</span>
            <span>{link.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
