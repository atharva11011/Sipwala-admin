"use client";

import { useEffect, useState } from "react";
import {
  PlusCircle,
  Pencil,
  Trash2,
  LoaderCircle,
  X,
  Eye,
  LayoutDashboard,
  FileText,
  RefreshCw,
  ImageOff,
  Search,
  TrendingUp,
  CalendarDays,
  User
} from "lucide-react";

import ConfirmModal from "./uic/confirmdel";
// import Button from "./uic/button";
import Alert from "./uic/Alert";
import { motion, AnimatePresence } from "framer-motion";
import ImageUploader from "./uic/ImageUploader";

const MEDIA_DOWNLOAD =
  "https://media.bizonance.in/api/v1/image/download/eca82cda-d4d7-4fe5-915a-b0880bb8de74/bizonance";
const MEDIA_UPLOAD =
  "https://media.bizonance.in/api/v1/image/upload/eca82cda-d4d7-4fe5-915a-b0880bb8de74/bizonance";

// Utility function for avatars
const getInitials = (name) => name?.split(" ").map((n) => n[0]).join("").toUpperCase().substring(0, 2) || "S";

function StatCard({ label, value, icon: Icon, sub }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200/60 p-5 shadow-sm flex items-start gap-4 hover:shadow-md transition-shadow">
      <div className="w-10 h-10 rounded-xl bg-blue-50/80 flex items-center justify-center shrink-0 border border-blue-100">
        <Icon size={18} className="text-blue-600" />
      </div>
      <div>
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-0.5">
          {label}
        </p>
        <p className="text-3xl font-extrabold text-gray-900 leading-none tracking-tight">{value}</p>
        {sub && <p className="text-xs text-gray-400 mt-1.5 font-medium">{sub}</p>}
      </div>
    </div>
  );
}

function BlogCard({ blog, onEdit, onView, onDelete }) {
  const imageUrl = blog.image ? `${MEDIA_DOWNLOAD}/${blog.image}` : null;
  const displayDate = blog.publishedAt
    ? new Date(blog.publishedAt).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
    : "Recently published";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      className="group relative bg-white rounded-2xl border border-gray-200/60 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
    >
      {/* IMAGE ZONE */}
      <div className="relative h-48 bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden shrink-0 border-b border-gray-100">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={blog.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 opacity-40">
            <ImageOff size={28} className="text-slate-500" />
            <span className="text-xs text-slate-500 font-medium">No cover image</span>
          </div>
        )}
        {/* Scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Status pill */}
        <div className="absolute top-3 left-3">
          <span className="px-2.5 py-1 bg-white/90 backdrop-blur-md text-gray-800 text-[10px] font-bold uppercase tracking-wider rounded-lg shadow-sm border border-gray-200/50">
            Published
          </span>
        </div>

        {/* Action cluster — always visible on hover */}
        <div className="absolute top-3 right-3 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          {[
            {
              icon: <Pencil size={14} />,
              label: "Edit",
              onClick: () => onEdit(blog.id),
              color: "hover:bg-blue-50 text-blue-600",
            },
            {
              icon: <Eye size={14} />,
              label: "View",
              onClick: () => onView(blog),
              color: "hover:bg-green-50 text-green-600",
            },
            {
              icon: <Trash2 size={14} />,
              label: "Delete",
              onClick: () => onDelete(blog.id),
              color: "hover:bg-red-50 text-red-500",
            },
          ].map(({ icon, label, onClick, color }) => (
            <button
              key={label}
              aria-label={label}
              onClick={onClick}
              className={`w-8 h-8 flex items-center justify-center bg-white/95 backdrop-blur-sm rounded-lg shadow-sm border border-gray-100 transition-colors ${color}`}
            >
              {icon}
            </button>
          ))}
        </div>
      </div>

      {/* CONTENT ZONE */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        <div>
          <div className="flex items-center gap-1.5 mb-2 text-gray-400">
            <CalendarDays size={12} />
            <p className="text-xs font-semibold uppercase tracking-wider">
              {displayDate}
            </p>
          </div>
          <h3 className="font-bold text-base leading-snug text-gray-900 line-clamp-2 mb-2 group-hover:text-blue-600 transition-colors">
            {blog.title}
          </h3>
          <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed min-h-[40px]">
            {blog.description || "No description provided for this article."}
          </p>
        </div>

        {/* Footer row */}
        <div className="flex items-center justify-between pt-4 mt-auto border-t border-gray-100">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center text-blue-700 text-xs font-bold border border-blue-100">
              {getInitials(blog.author || "Sipwala Team")}
            </div>
            <p className="text-xs font-semibold text-gray-700 truncate max-w-[120px]">
              {blog.author || "Sipwala Team"}
            </p>
          </div>
          <button
            onClick={() => onView(blog)}
            className="text-xs font-bold text-blue-600 hover:text-blue-800 transition-colors flex items-center gap-1"
          >
            Read <span className="text-lg leading-none group-hover:translate-x-0.5 transition-transform">→</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function BlogsManager() {
  const API_BASE_URL = "http://localhost:4000/api/blogs";

  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  const [panelOpen, setPanelOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({ title: "", author: "", description: "" });
  const [imagePreview, setImagePreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [initialImage, setInitialImage] = useState(null);

  const [quickViewBlog, setQuickViewBlog] = useState(null);

  const [deleteId, setDeleteId] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const [alert, setAlert] = useState({ show: false, type: "", message: "" });

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      const res = await fetch(API_BASE_URL);
      const data = await res.json();
      setBlogs(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error fetching blogs:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const filteredBlogs = blogs.filter(
    (b) =>
      b.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.author?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const openCreatePanel = () => {
    setEditingId(null);
    setForm({ title: "", author: "", description: "" });
    setImagePreview(null);
    setImageFile(null);
    setInitialImage(null);
    setPanelOpen(true);
  };

  const openEditPanel = async (id) => {
    try {
      setEditingId(id);
      const res = await fetch(`${API_BASE_URL}/${id}`);
      const blog = await res.json();
      setForm({
        title: blog.title || "",
        author: blog.author || "",
        description: blog.description || "",
      });
      setInitialImage(blog.image);
      setImagePreview(blog.image ? `${MEDIA_DOWNLOAD}/${blog.image}` : null);
      setImageFile(null);
      setPanelOpen(true);
    } catch (err) {
      console.error("Error setting edit panel:", err);
    }
  };

  const uploadToMedia = async (file) => {
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch(MEDIA_UPLOAD, { method: "POST", body: fd });
      if (!res.ok) return null;
      const data = await res.json();
      return data?.uploadedImages?.[0]?.filename || null;
    } catch (err) {
      console.error("Upload error:", err);
      return null;
    }
  };

  const saveBlog = async () => {
    if (!form.title.trim() || !form.description.trim()) {
      setAlert({ show: true, type: "error", message: "Title and description are required." });
      return;
    }
    try {
      setSaving(true);
      let finalImage = initialImage;
      if (imageFile) finalImage = await uploadToMedia(imageFile);

      const payload = {
        title: form.title.trim(),
        description: form.description.trim(),
        author: form.author.trim() || "Sipwala Team",
        image: finalImage || null,
      };

      const method = editingId ? "PUT" : "POST";
      const url = editingId ? `${API_BASE_URL}/${editingId}` : API_BASE_URL;

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setAlert({
          show: true,
          type: "success",
          message: editingId ? "Blog updated successfully!" : "Blog published successfully!",
        });
        setPanelOpen(false);
        await fetchBlogs();
      }
    } catch (err) {
      console.error("Error saving blog:", err);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteConfirm = async () => {
    try {
      await fetch(`${API_BASE_URL}/${deleteId}`, { method: "DELETE" });
      setBlogs((prev) => prev.filter((b) => b.id !== deleteId));
    } catch (err) {
      console.error("Error deleting blog:", err);
    } finally {
      setIsDeleteModalOpen(false);
      setDeleteId(null);
    }
  };

  if (loading)
    return (
      <div className="flex h-full min-h-full flex-col items-center justify-center gap-4 bg-gray-50/60">
        <div className="w-12 h-12 rounded-2xl bg-white shadow-sm border border-gray-100 flex items-center justify-center">
          <LoaderCircle className="animate-spin text-blue-600" size={24} />
        </div>
        <p className="text-sm font-semibold text-gray-500 tracking-wide">Loading your content...</p>
      </div>
    );

  return (
    <>
      <ConfirmModal
        open={isDeleteModalOpen}
        title="Delete this blog?"
        message="This post will be permanently removed from your site and cannot be recovered."
        onConfirm={handleDeleteConfirm}
        onCancel={() => setIsDeleteModalOpen(false)}
      />

      {/* GLOBAL ALERT */}
      {alert.show && !panelOpen && (
        <div className="fixed bottom-6 right-6 z-[80]">
          <Alert
            show={alert.show}
            message={alert.message}
            type={alert.type}
            onClose={() => setAlert({ ...alert, show: false })}
          />
        </div>
      )}
      
      {/* ── QUICK VIEW MODAL ── */}
      <AnimatePresence>
        {quickViewBlog && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              onClick={() => setQuickViewBlog(null)}
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 20 }}
              transition={{
                type: "spring",
                stiffness: 280,
                damping: 28,
              }}
              className="relative w-full max-w-4xl bg-white rounded-[2rem] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col z-10"
            >
              {/* Close */}
              <button
                onClick={() => setQuickViewBlog(null)}
                className="absolute top-5 right-5 z-30 w-10 h-10 rounded-full bg-black/50 backdrop-blur-md text-white flex items-center justify-center hover:bg-black/70 transition"
              >
                <X size={18} />
              </button>

              <div className="overflow-y-auto flex-1">
                {/* HERO */}
                {quickViewBlog.image ? (
                  <div className="relative h-[260px] sm:h-[380px] overflow-hidden">
                    <img
                      src={`${MEDIA_DOWNLOAD}/${quickViewBlog.image}`}
                      alt={quickViewBlog.title}
                      className="w-full h-full object-cover"
                    />

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

                    {/* Hero Content */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
                      <div className="flex flex-wrap items-center gap-3 mb-4">
                        <span className="px-3 py-1 bg-blue-600 text-white text-[10px] font-bold uppercase tracking-wider rounded-lg">
                          Published
                        </span>

                        <span className="text-sm text-white/90">
                          {quickViewBlog.publishedAt
                            ? new Date(
                              quickViewBlog.publishedAt
                            ).toLocaleDateString("en-US", {
                              month: "long",
                              day: "numeric",
                              year: "numeric",
                            })
                            : "Recently published"}
                        </span>
                      </div>

                      <h1 className="text-white text-3xl sm:text-5xl font-extrabold leading-tight break-words max-w-4xl">
                        {quickViewBlog.title}
                      </h1>
                    </div>
                  </div>
                ) : (
                  <div className="bg-gradient-to-br from-blue-50 via-white to-gray-50 px-8 py-10 border-b border-gray-100">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="px-3 py-1 bg-blue-600 text-white text-[10px] font-bold uppercase tracking-wider rounded-lg">
                        Published
                      </span>

                      <span className="text-sm text-gray-500">
                        {quickViewBlog.publishedAt
                          ? new Date(
                            quickViewBlog.publishedAt
                          ).toLocaleDateString("en-US", {
                            month: "long",
                            day: "numeric",
                            year: "numeric",
                          })
                          : "Recently published"}
                      </span>
                    </div>

                    <h1 className="text-gray-900 text-3xl sm:text-5xl font-extrabold leading-tight break-words">
                      {quickViewBlog.title}
                    </h1>
                  </div>
                )}

                {/* CONTENT */}
                <div className="px-6 sm:px-10 py-8">
                  {/* Author */}
                  <div className="flex items-center gap-4 pb-8 border-b border-gray-100 mb-8">
                    <div className="w-14 h-14 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-700 font-bold text-lg">
                      {getInitials(
                        quickViewBlog.author || "Sipwala Team"
                      )}
                    </div>

                    <div>
                      <h3 className="font-bold text-gray-900 text-lg">
                        {quickViewBlog.author || "Sipwala Team"}
                      </h3>

                      <p className="text-sm text-gray-500">
                        Author
                      </p>
                    </div>
                  </div>

                  {/* Blog Content */}
                  <div className="prose prose-gray max-w-none">
                    <p className="text-gray-700 leading-8 text-base whitespace-pre-wrap break-words">
                      {quickViewBlog.description ||
                        "No description provided."}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>


      {/* ── SIDEBAR SLIDE PANEL ── */}
      <AnimatePresence>
        {panelOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.45 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-900 z-40 backdrop-blur-sm"
              onClick={() => setPanelOpen(false)}
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 280, damping: 32 }}
              className="fixed top-0 right-0 w-full max-w-lg h-full bg-white z-50 shadow-2xl flex flex-col border-l border-gray-100"
            >
              <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100 shrink-0 bg-white">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-blue-50/80 border border-blue-100 flex items-center justify-center">
                    <FileText size={16} className="text-blue-600" />
                  </div>
                  <h2 className="text-lg font-bold text-gray-900">
                    {editingId ? "Edit blog post" : "New blog"}
                  </h2>
                </div>
                <button
                  className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-500 transition-colors focus:ring-2 focus:ring-gray-200 outline-none"
                  onClick={() => setPanelOpen(false)}
                  aria-label="Close panel"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6 custom-scrollbar bg-gray-50/30 flex flex-col">
                <div className="grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-5 items-start">
                  <div className="h-[142px] w-full rounded-xl overflow-hidden border-2 border-dashed border-gray-200 shadow-sm bg-white hover:border-blue-400 hover:bg-blue-50/30 transition-all flex items-center justify-center relative">
                    <ImageUploader
                      image={imagePreview}
                      onImageChange={(file) => {
                        setImagePreview(file ? URL.createObjectURL(file) : null);
                        setImageFile(file);
                      }}
                    />
                  </div>

                  <div className="flex flex-col gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">
                        Title <span className="text-red-500">*</span>
                      </label>
                      <input
                        className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all shadow-sm bg-white"
                        placeholder="Enter an engaging title..."
                        value={form.title}
                        onChange={(e) => setForm({ ...form, title: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                        <User size={12} /> Author
                      </label>
                      <input
                        className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all shadow-sm bg-white"
                        placeholder="e.g. Sipwala Team"
                        value={form.author}
                        onChange={(e) => setForm({ ...form, author: e.target.value })}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-col flex-1">
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Description<span className="text-red-500">*</span>
                    </label>
                    <span className="text-[11px] font-medium text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">
                      {form.description.length}/1000
                    </span>
                  </div>
                  <textarea
                    className="w-full flex-1 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-400 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all leading-relaxed shadow-sm bg-white"
                    placeholder="Write the full description or content for the blog post..."
                    maxLength={1000}
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                  />
                </div>

                {alert.show && panelOpen && (
                  <Alert
                    show={alert.show}
                    message={alert.message}
                    type={alert.type}
                    onClose={() => setAlert({ ...alert, show: false })}
                  />
                )}
              </div>

              <div className="px-6 py-4 border-t border-gray-100 flex gap-4 shrink-0 bg-white">
                <button
                  type="button"
                  onClick={() => setPanelOpen(false)}
                  className="flex-1 py-2.5 text-sm font-bold text-gray-700 bg-white border border-gray-200 hover:bg-gray-50 rounded-xl transition text-center shadow-sm"
                >
                  Cancel
                </button>
                <button
                  onClick={saveBlog}
                  disabled={saving}
                  className="flex-1 flex items-center justify-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white text-sm font-semibold rounded-xl shadow-sm transition-all active:scale-[0.98]"
                >
                  {saving ? (
                    <>
                      <LoaderCircle size={16} className="animate-spin" />
                      Saving...
                    </>
                  ) : editingId ? (
                    "Save changes"
                  ) : (
                    "Publish post"
                  )}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      {/* ── MAIN LAYOUT ── */}
      <div className="min-h-full bg-gray-50/60 font-sans">
        <div className="max-w-[1400px] mx-auto px-6 pt-0 pb-10 space-y-8">

          {/* Elevated Toolbar Area */}
          <div className="bg-white p-4 rounded-[1.25rem] border border-gray-200 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">

            {/* Left side grouping: Title, Search, Refresh */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 lg:gap-6 w-full lg:w-auto">
              {/* Title & Subtitle */}
              <div className="shrink-0 min-w-[120px]">
                <h2 className="text-base font-bold text-gray-900">Blog posts</h2>
                <p className="text-xs font-medium text-gray-400 mt-0.5">
                  Showing {filteredBlogs.length} of {blogs.length} articles
                </p>
              </div>

              {/* Vertical Separator */}
              <div className="hidden sm:block w-px h-8 bg-gray-100" />

              {/* Search & Refresh Actions */}
              <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
                {/* Search Input */}
                <div className="relative w-full sm:w-64">
                  <Search
                    size={15}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                  />
                  <input
                    type="text"
                    placeholder="Search title or author…"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-xl text-sm text-gray-800 placeholder-gray-400 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all"
                  />
                </div>

                {/* Refresh Button */}
                <button
                  onClick={fetchBlogs}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2 border border-gray-200 text-sm text-gray-700 font-semibold rounded-xl hover:bg-gray-50 hover:text-blue-600 transition-colors shadow-sm bg-white"
                >
                  <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
                  <span>Refresh</span>
                </button>
              </div>
            </div>

            {/* Right side grouping: New Blog Button */}
            <div className="shrink-0 w-full lg:w-auto mt-2 lg:mt-0">
              <button
                onClick={openCreatePanel}
                className="w-full lg:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#2563eb] hover:bg-blue-700 text-white text-sm font-semibold rounded-xl shadow-sm hover:shadow-md transition-all active:scale-[0.98]"
              >
                <PlusCircle size={16} />
                New blog
              </button>
            </div>

          </div>

          {/* Blog grid */}
          <AnimatePresence mode="popLayout">
            {filteredBlogs.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white border border-gray-200 rounded-[1.5rem] p-16 text-center shadow-sm"
              >
                <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center transform rotate-3">
                  <FileText size={28} className="text-blue-500" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {searchQuery ? "No results found" : "No publications yet"}
                </h3>
                <p className="text-sm text-gray-500 mb-6 max-w-md mx-auto">
                  {searchQuery
                    ? `We couldn't find anything matching "${searchQuery}". Try adjusting your search keywords.`
                    : "Your blog is looking a little empty. Create your first post to start engaging with your audience."}
                </p>
                {!searchQuery && (
                  <button
                    onClick={openCreatePanel}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 shadow-sm transition-all"
                  >
                    <PlusCircle size={16} />
                    Write your first post
                  </button>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="grid"
                layout
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              >
                <AnimatePresence>
                  {filteredBlogs.map((blog) => (
                    <BlogCard
                      key={blog.id}
                      blog={blog}
                      onEdit={openEditPanel}
                      onView={setQuickViewBlog}
                      onDelete={(id) => {
                        setDeleteId(id);
                        setIsDeleteModalOpen(true);
                      }}
                    />
                  ))}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </>
  );
}