// src/components/Header.jsx

import React, { useRef, useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  LogOut,
  BookOpen,
  LayoutDashboard,
  HelpCircle,
  Home,
  SquareGanttChart,
  Menu,
  X,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { motion } from "framer-motion";
import gsap from "gsap";

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const [openMenu, setOpenMenu] = useState(false);

  const navRef = useRef([]);

  const navItems = [
    { name: "Home", path: "/", icon: Home },
    { name: "Courses", path: "/courses", icon: BookOpen },
    { name: "Quiz", path: "/quiz", icon: HelpCircle },
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  ];

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // -----------------------------
  // GSAP MAGNETIC HOVER EFFECT
  // -----------------------------
  useEffect(() => {
    navRef.current.forEach((el) => {
      if (!el) return;

      const strength = 20;

      const move = (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        gsap.to(el, {
          x: x / strength,
          y: y / strength,
          duration: 0.3,
        });
      };

      const reset = () => {
        gsap.to(el, { x: 0, y: 0, duration: 0.3 });
      };

      el.addEventListener("mousemove", move);
      el.addEventListener("mouseleave", reset);

      return () => {
        el.removeEventListener("mousemove", move);
        el.removeEventListener("mouseleave", reset);
      };
    });
  }, [navItems]);

  return (
    <motion.header
      initial={{ opacity: 0, y: -22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="
sticky top-0 z-50
bg-gradient-to-r from-orange-500/70 via-red-500/70 to-purple-400/70
backdrop-blur-xl
shadow-[0_6px_25px_rgba(0,0,0,0.1)]
border-b border-white/10
px-4 py-3
      "
    >
      <div className="flex justify-between items-center max-w-7xl mx-auto">

        {/* ================= LOGO ================= */}
        <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.93 }}>
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-primary-blue p-1.5 rounded-lg shadow-md text-white">
              <SquareGanttChart size={22} />
            </div>
            <span className="text-2xl font-bold text-black">EduQuest</span>
          </Link>
        </motion.div>

        {/* ================= NAV ITEMS (DESKTOP) ================= */}
        <nav className="hidden md:flex gap-8 text-black font-medium">
          {navItems.map((item, i) => {
            const active = location.pathname === item.path;

            return (
              <motion.div
                key={item.name}
                ref={(el) => (navRef.current[i] = el)}
                className="relative cursor-pointer"
                whileHover={{ scale: 1.07 }}
                whileTap={{ scale: 0.92 }}
              >
                <Link
                  to={item.path}
                  className={`flex items-center gap-1 transition-all ${
                    active
                      ? "text-primary-blue font-semibold"
                      : "hover:text-emerald-700"
                  }`}
                >
                  <item.icon size={17} />
                  {item.name}
                </Link>

                {/* Underline Animation */}
                <motion.span
                  initial={{ width: 0 }}
                  animate={{ width: active ? "100%" : "0%" }}
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.23 }}
                  className="absolute left-0 -bottom-1 h-[2px] bg-primary-blue rounded-full"
                />
              </motion.div>
            );
          })}
        </nav>

        {/* ================= RIGHT SIDE (USER + LOGOUT) ================= */}
        <div className="hidden md:flex items-center gap-4">

         

          {/* Logout */}
          <motion.button
            whileHover={{ scale: 1.1, color: "#2563eb" }}
            whileTap={{ scale: 0.9 }}
            onClick={handleLogout}
            className="flex items-center gap-1 text-gray-700"
          >
            <LogOut size={18} />
            Logout
          </motion.button>
        </div>

        {/* ================= MOBILE HAMBURGER ================= */}
        <motion.button
          whileTap={{ scale: 0.85 }}
          className="md:hidden p-2"
          onClick={() => setOpenMenu(!openMenu)}
        >
          {openMenu ? <X size={26} /> : <Menu size={26} />}
        </motion.button>

      </div>

      {/* ================= MOBILE MENU ================= */}
      {openMenu && (
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden mt-3 flex flex-col gap-4 bg-white/80 backdrop-blur-md p-4 rounded-xl shadow-lg border border-gray-200"
        >
          {navItems.map((item) => {
            const active = location.pathname === item.path;

            return (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setOpenMenu(false)}
                className={`flex items-center gap-3 py-2 text-lg transition-all ${
                  active ? "text-primary-blue font-bold" : "text-gray-700"
                }`}
              >
                <item.icon size={20} /> {item.name}
              </Link>
            );
          })}

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 py-2 text-lg text-red-600"
          >
            <LogOut size={20} /> Logout
          </button>
        </motion.div>
      )}
    </motion.header>
  );
};

export default Header;
