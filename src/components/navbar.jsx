import React, { useState, useEffect } from "react";
import Help from "./Helpcenter.jsx";
import { LogOut, Menu } from "lucide-react";
import bizologo from "../assets/bizonance_logo.png";
import { useNavigate } from "react-router-dom";

/* MEDIA SERVER */
const MEDIA_DOWNLOAD =
  "https://media.bizonance.in/api/v1/image/download/eca82cda-d4d7-4fe5-915a-b0880bb8de74/bizonance";

const Navbar = ({ isSidebarOpen, setIsSidebarOpen }) => {
  const navigate = useNavigate();
  const [showConfirm, setShowConfirm] = useState(false);

  // ------------------------------
  // Dynamic Logo
  // ------------------------------
  const [dynamicLogo, setDynamicLogo] = useState(null);

  useEffect(() => {
    fetchLogo();
  }, []);

  const fetchLogo = async () => {
    try {
      const res = await fetch("http://localhost:4000/api/home");
      if (!res.ok) {
        const errorText = await res.text();
        console.error("Error fetching logo: API returned", res.status, errorText);
        return;
      }

      const { data } = await res.json();
      const home = data?.[0];

      if (home?.logo) {
        setDynamicLogo(`${MEDIA_DOWNLOAD}/${home.logo}`);
      } else {
        setDynamicLogo(null);
      }
    } catch (err) {
      console.error("Error fetching logo:", err);
    }
  };

  // ------------------------------
  // Logout
  // ------------------------------
  const handleLogout = () => setShowConfirm(true);

  const confirmLogout = () => {
    setShowConfirm(false);
    localStorage.removeItem("token");
    localStorage.removeItem("admin");
    navigate("/login");
  };

  return (
    <div className="relative navbar fixed top-0 left-0 right-0 z-50 flex items-center justify-between p-4 h-[80px] bg-white/95 backdrop-blur border-b border-gray-200/70 shadow-sm">
      {/* LEFT SIDE */}
      <div className="flex items-center space-x-4">
        <Menu
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          size={50}
          className={` rounded-full hover:bg-gray-200 h-10 w-10 p-2 cursor-pointer ${
            isSidebarOpen ? "bg-gray-100" : "bg-transparent"
          }`}
        />

        {/* Dynamic Logo */}
        {dynamicLogo ? (
          <img
            src={dynamicLogo}
            className="h-[40px] object-contain"
            alt="Logo"
          />
        ) : (
          <span className="font-headline font-extrabold tracking-tight leading-none text-[24px] md:text-[28px] text-red-700">
            SIPWALA
          </span>
        )}
      </div>

      {/* RIGHT SIDE - Bizo Logo Dropdown */}
      <div className="relative group inline-block">
        <img
          src={bizologo}
          alt="Bizonance Logo"
          className="h-10 w-10 cursor-pointer rounded-full hover:ring-2 hover:ring-gray-300"
        />

        <div className="absolute -left-36 mt-0 opacity-0 invisible group-hover:opacity-100 group-hover:visible w-44 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
          <ul className="py-2 text-gray-700">
            <li
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 cursor-pointer"
            >
              <LogOut size={18} /> Logout
            </li>
          </ul>
        </div>
      </div>

      {/* LOGOUT CONFIRMATION MODAL */}
      {showConfirm && (
       <div className="fixed inset-0 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm z-50 px-4">
          <div className="bg-white w-full max-w-sm rounded-2xl shadow-[0_20px_48px_rgba(15,23,42,0.18)] border border-slate-200 p-6 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-50">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                className="h-6 w-6 text-red-500"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M18 15l3-3m0 0l-3-3m3 3H9"
                />
              </svg>
            </div>

            <p className="mt-4 text-lg font-semibold text-slate-800">
              Log out of your account?
            </p>
            <p className="mt-1 text-sm text-slate-500">
              You&apos;ll need to sign in again to access the dashboard.
            </p>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowConfirm(false)}
                className="flex-1 px-4 py-2.5 rounded-lg font-semibold text-sm text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors"
              >
                Cancel
              </button>

              <button
                onClick={confirmLogout}
                className="flex-1 px-4 py-2.5 rounded-lg font-semibold text-sm text-white bg-blue-600 hover:bg-blue-700 transition-colors"
              >
                Log out
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Border Colors */}
      <div className="absolute bottom-0 left-0 w-full flex h-[6px]">
        <div className="w-1/3 bg-gradient-to-r from-yellow-300 to-orange-400"></div>
        <div className="w-1/3 bg-blue-800"></div>
        <div className="w-1/3 bg-red-600"></div>
      </div>
    </div>
  );
};

export default Navbar;

