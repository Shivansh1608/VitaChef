import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="sticky top-0 z-20 border-b border-slate-800/60 bg-slate-950/80 px-4 py-4 backdrop-blur-xl shadow-lg shadow-slate-950/20 sm:px-6">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3 font-semibold text-white">
          <span className="text-3xl">🥗</span>
          <div>
            <p className="text-lg leading-none">VitaChef</p>
            <p className="text-xs text-slate-400">Smart meals, elevated.</p>
          </div>
        </Link>

        <div className="flex flex-wrap items-center gap-3">
          {user ? (
            <>
              <span className="hidden sm:inline text-sm text-slate-300">
                Hi, {user.name.split(" ")[0]}
              </span>
              <button onClick={handleLogout} className="btn-secondary text-sm">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-secondary text-sm">
                Login
              </Link>
              <Link to="/signup" className="btn-primary text-sm">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
