"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CircleHelp,
  Image as ImageIcon, // Aliased to prevent conflict with standard JS Image
  LayoutDashboard,
  Menu,
  X,
  FileText,
  Contact, 
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

const sidebarItems = [
  {
    title: "Dashboard",
    Icon: LayoutDashboard,
    route: "/main/dashboard",
    bottom: true,
  },
  {
    title: "Inquiries",
    Icon: Contact,
    route: "/main/total-inquiries",
  },
  {
    title: "Blogs",
    Icon: FileText,
    route: "/main/total-blogs",
  },
  {
    title: "Gallery",
    Icon: ImageIcon,
    route: "/main/gallery",
  },
  {
    title: "Help Center",
    Icon: CircleHelp,
    route: "/main/help-center",
  },
];

function Sidebar({ isOpen: propIsOpen = true }) {
  const [isMobile, setIsMobile] = useState(false);
  const [isOpen, setIsOpen] = useState(propIsOpen);
  const location = useLocation();
  const navigate = useNavigate();

  const bottomItems = useMemo(() => sidebarItems.filter((i) => i.bottom), []);

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (mobile) setIsOpen(false);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    if (!isMobile) setIsOpen(propIsOpen);
  }, [propIsOpen, isMobile]);

  const isActiveRoute = (route) => {
    if (route === "/main/dashboard") return location.pathname === "/main/dashboard";
    return location.pathname === route || location.pathname.startsWith(`${route}/`);
  };

  const handleNavigate = (route) => {
    navigate(route);
    if (isMobile) setIsOpen(false);
  };

  const renderSidebarButton = (item, index) => {
    const isActive = isActiveRoute(item.route);

    return (
      <motion.div
        key={index}
        className="relative group"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <button
          onClick={() => handleNavigate(item.route)}
          className={`flex items-center ${
            isOpen ? "justify-start space-x-3 whitespace-nowrap" : "justify-center"
          } py-2.5 px-5 rounded-r-full text-sm w-full ${
            isActive
              ? "bg-blue-50 text-blue-950"
              : "text-gray-700 hover:bg-gray-100"
          }`}
        >
          <item.Icon className="w-4 h-4" />
          {isOpen && (
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="font-medium"
            >
              {item.title}
            </motion.span>
          )}
        </button>
      </motion.div>
    );
  };

  const renderMobileTab = (item, index) => {
    const isActive = isActiveRoute(item.route);

    return (
      <motion.div
        key={index}
        className="flex mx-auto items-center justify-center px-2"
        whileTap={{ scale: 0.95 }}
      >
        <button
          onClick={() => handleNavigate(item.route)}
          className={`flex flex-col items-center justify-center w-full py-2 px-1 ${
            isActive ? "text-blue-800" : "text-gray-500"
          }`}
        >
          <item.Icon className="w-5 h-5 mb-1" />
          <span className="text-xs truncate">{item.title}</span>
        </button>
      </motion.div>
    );
  };

  return (
    <>
      {/* Mobile menu floating button */}
      {isMobile && !isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed top-4 left-4 z-50 p-2 bg-white rounded-full shadow-md"
        >
          <Menu className="w-6 h-6" />
        </button>
      )}

      {/* Desktop Layout */}
      {!isMobile && (
        <motion.div
          className="sidebar fixed left-0 top-0 z-40 flex h-screen flex-col border-r-2 bg-white/95 pt-24 px-2 backdrop-blur overflow-y-auto"
          animate={{
            width: isOpen ? "16rem" : "5rem",
          }}
          transition={{
            type: "spring",
            damping: 25,
            stiffness: 300,
          }}
        >
          <div className="space-y-2">
            {sidebarItems.map((item, index) => renderSidebarButton(item, index))}
          </div>
        </motion.div>
      )}

      {/* Mobile Layout Components */}
      {isMobile && (
        <>
          {/* Mobile Sidebar Slide-out Drawer */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ x: -300 }}
                animate={{ x: 0 }}
                exit={{ x: -300 }}
                transition={{ type: "spring", stiffness: 260, damping: 25 }}
                className="fixed top-0 left-0 h-full w-80 bg-white shadow-2xl z-[60] border-r overflow-y-auto"
              >
                <button
                  onClick={() => setIsOpen(false)}
                  className="absolute top-4 right-4 p-2 bg-white rounded-full shadow"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="pt-20 space-y-1">
                  {sidebarItems.map((item, index) =>
                    renderSidebarButton(item, index)
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Mobile Bottom Bar → ONLY bottom:true items */}
          <motion.div
            className="fixed p-2 bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-[50] shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]"
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <div className="flex overflow-x-auto no-scrollbar justify-around">
              {bottomItems.map((item, index) => renderMobileTab(item, index))}
            </div>
          </motion.div>
        </>
      )}
    </>
  );
}

export default Sidebar;
