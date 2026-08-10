import React from "react";
import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import { useAuth } from "../context/AuthContext";

const quickLinks = [
  { to: "/recipe-generator", icon: "🍳", title: "Generate a Recipe", desc: "From ingredients you already have" },
  { to: "/meal-planner", icon: "📅", title: "Plan Your Week", desc: "Get a full 7-day meal plan" },
  { to: "/grocery-list", icon: "🛒", title: "Grocery List", desc: "Build a shopping list from your plan" },
  { to: "/chatbot", icon: "💬", title: "Ask VitaChef", desc: "Chat about nutrition & recipes" },
  { to: "/saved-recipes", icon: "📖", title: "Saved Recipes", desc: "Browse & search your saved recipes" },
];

const stats = [
  { label: "Meal plans built", value: "8", tone: "emerald" },
  { label: "Recipes saved", value: "24", tone: "sky" },
  { label: "Smart lists ready", value: "3", tone: "violet" },
];

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div className="flex min-h-[calc(100vh-80px)] flex-col bg-slate-950 sm:flex-row">
      <Sidebar />
      <main className="flex-1 p-4 sm:p-8 lg:p-10">
        <section className="rounded-[32px] border border-white/10 bg-slate-900/80 p-8 shadow-2xl shadow-slate-950/30 backdrop-blur-xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm uppercase tracking-[0.24em] text-cyan-300/80">Welcome back</p>
              <h1 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">
                Ready to cook something amazing today, {user?.name?.split(" ")[0] || "Chef"}?
              </h1>
              <p className="mt-4 max-w-2xl text-slate-300 sm:text-lg">
                Your AI kitchen companion is ready to serve curated recipes, meal plans,
                and shopping lists tailored perfectly to your goals.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-3">
              {stats.map((item) => (
                <div key={item.label} className="rounded-3xl border border-white/10 bg-slate-950/80 p-4 text-center">
                  <p className={`text-sm uppercase tracking-[0.24em] text-${item.tone}-300/80`}>
                    {item.label}
                  </p>
                  <p className="mt-3 text-3xl font-semibold text-white">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-8 grid gap-5 lg:grid-cols-2">
          {quickLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="group rounded-[28px] border border-white/10 bg-slate-900/70 p-6 transition duration-300 hover:-translate-y-0.5 hover:bg-slate-900/95 hover:shadow-[0_20px_70px_rgba(14,31,68,0.25)]"
            >
              <div className="flex items-center gap-4">
                <span className="text-3xl">{link.icon}</span>
                <div>
                  <h3 className="text-xl font-semibold text-white transition duration-300 group-hover:text-cyan-300">
                    {link.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{link.desc}</p>
                </div>
              </div>
            </Link>
          ))}
        </section>

        <section className="mt-8 rounded-[32px] border border-white/10 bg-gradient-to-br from-slate-900/90 via-slate-950/80 to-slate-900/80 p-6 shadow-2xl shadow-slate-950/30">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Your next step</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">Launch your next meal plan with a single click.</h2>
            </div>
            <Link to="/meal-planner" className="btn-primary mt-3 w-full justify-center sm:mt-0 sm:w-auto">
              Start meal planner
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
