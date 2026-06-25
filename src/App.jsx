import React from "react";
import { HashRouter as Router, Navigate, Routes, Route } from "react-router-dom";

import Login from "./components/Login.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import MainApp from "./components/MainApp.jsx";
import Dashboard from "./components/Dashboard.jsx";
import InquiriesPage from "./components/InquiriesPage.jsx";
import BlogsManager from "./components/blogs.jsx";
import GalleryEditor from "./components/GalleryAdmin.jsx";
import HelpCenter from "./components/Helpcenter.jsx";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/main" element={<MainApp />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="total-inquiries" element={<InquiriesPage />} />
            <Route path="total-blogs" element={<BlogsManager />} />
            <Route path="gallery" element={<GalleryEditor />} />
            <Route path="help-center" element={<HelpCenter />} />
          </Route>
        </Route>
      </Routes>
    </Router>
  );
};

export default App;
