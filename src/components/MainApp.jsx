import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './navbar.jsx'
import Menu from './Sidebar.jsx'

function MainApp() {

  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
      <div className="fixed inset-0 overflow-hidden bg-gray-50">
        <Navbar isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen}  />
        <Menu isOpen={isSidebarOpen} />
        <main
          className={`h-full overflow-y-auto overflow-x-hidden pt-3 pb-20 transition-all duration-300 ${
            isSidebarOpen ? "md:pl-64" : "md:pl-20"
          }`}
        >
          <Outlet />
        </main>
      </div>
  );
}

export default MainApp
