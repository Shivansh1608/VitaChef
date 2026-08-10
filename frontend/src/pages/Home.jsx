import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import HeroScene from "../components/HeroScene";

const features = [
  { icon: "🍳", title: "AI Recipe Generator", desc: "Turn ingredients into delicious, nutrition-smart meals instantly." },
  { icon: "📅", title: "Weekly Meal Planner", desc: "Auto-build curated weekly plans for your goals and schedule." },
  { icon: "🛒", title: "Smart Grocery Lists", desc: "Generate optimized shopping lists from your meal plan." },
  { icon: "💬", title: "Nutrition Chatbot", desc: "Ask food, nutrition, or wellness questions anytime." },
];

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="relative overflow-hidden bg-slate-950 text-white">
      <section className="relative min-h-screen">
        <div className="absolute inset-0 opacity-75 pointer-events-none">
          <HeroScene />
        </div>

        <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 py-20 sm:px-8 lg:px-16">
          <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:items-center">
            <div className="space-y-8">
              <span className="inline-flex rounded-full bg-emerald-400/10 px-5 py-2 text-sm font-semibold uppercase tracking-[0.32em] text-emerald-300 ring-1 ring-emerald-300/20">
                Premium AI meal planning for every kitchen
              </span>

              <div className="max-w-3xl">
                <h1 className="text-5xl font-extrabold leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl">
                  Transform your nutrition routine with smarter meal plans.
                </h1>
                <p className="mt-6 text-xl leading-9 text-slate-300 sm:text-2xl">
                  VitaChef turns ingredients, goals, and dietary preferences into tailored recipes,
                  weekly plans, and smart shopping lists — all inside a beautiful, immersive interface.
                </p>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <Link
                  to={user ? "/dashboard" : "/signup"}
                  className="btn-primary inline-flex w-full justify-center rounded-full px-10 py-4 text-lg font-semibold shadow-2xl shadow-cyan-500/20 sm:w-auto"
                >
                  {user ? "Open Dashboard" : "Start Free Trial"}
                </Link>
                <Link
                  to="/recipe-generator"
                  className="btn-secondary inline-flex w-full justify-center rounded-full px-10 py-4 text-lg font-semibold text-white/90 border-white/20 sm:w-auto"
                >
                  Explore Recipes
                </Link>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-5">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Fast Planning</p>
                  <p className="mt-3 text-2xl font-semibold text-white">7-day meal plans in seconds</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-5">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Custom Meals</p>
                  <p className="mt-3 text-2xl font-semibold text-white">Recipes built for your preferences</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-5">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Smart Lists</p>
                  <p className="mt-3 text-2xl font-semibold text-white">Grocery lists that save time</p>
                </div>
              </div>
            </div>

            <div className="rounded-[40px] border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-slate-950/40 backdrop-blur-xl">
              <div className="rounded-[32px] bg-gradient-to-br from-cyan-500/10 via-slate-900/60 to-slate-900/40 p-6 text-white">
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-200/70">Your AI kitchen companion</p>
                <h2 className="mt-4 text-3xl font-semibold">Create meals, plan your week, and shop with confidence.</h2>
                <p className="mt-4 text-sm leading-6 text-slate-300">
                  VitaChef blends AI intelligence with nutrition-first recipes, making it easy to stay on track.
                </p>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5">
                  <p className="text-sm text-slate-400">AI Recipe Generator</p>
                  <p className="mt-3 text-lg font-semibold text-white">Dynamic recipes from what you already have.</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5">
                  <p className="text-sm text-slate-400">Nutrition Chatbot</p>
                  <p className="mt-3 text-lg font-semibold text-white">Ask meal and health questions anytime.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-950/70 py-20">
        <div className="mx-auto max-w-7xl space-y-8 px-6 sm:px-8 lg:px-12">
          <div className="grid gap-6 lg:grid-cols-4">
            {features.map((feature) => (
              <article key={feature.title} className="glass-card p-8 transition duration-500 hover:-translate-y-2 hover:bg-white/10">
                <div className="text-5xl">{feature.icon}</div>
                <h3 className="mt-6 text-2xl font-semibold text-white">{feature.title}</h3>
                <p className="mt-4 text-base leading-7 text-slate-300">{feature.desc}</p>
              </article>
            ))}
          </div>

          <div className="rounded-[40px] border border-white/10 bg-slate-900/70 p-10 shadow-2xl shadow-slate-950/30 backdrop-blur-xl">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Designed for ambitious home cooks</p>
                <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
                  A larger, bolder front page for your best meal planning experience yet.
                </h2>
                <p className="mt-4 text-base leading-7 text-slate-300">
                  VitaChef gives you room to breathe, explore, and launch your food journey with confidence.
                </p>
              </div>
              <Link
                to={user ? "/dashboard" : "/signup"}
                className="btn-primary inline-flex w-full justify-center rounded-full px-8 py-4 text-lg font-semibold shadow-2xl shadow-cyan-500/20 sm:w-auto"
              >
                Start your meal plan
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
