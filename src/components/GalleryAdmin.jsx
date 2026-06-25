"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  PlusCircle,
  Pencil,
  Trash2,
  LoaderCircle,
  X,
  Eye,
  Image as ImageIcon,
  RefreshCw,
  Search,
  Tag,
} from "lucide-react";

import ConfirmModal from "./uic/confirmdel";
import Alert from "./uic/Alert";

const MEDIA_DOWNLOAD =
  "https://media.bizonance.in/api/v1/image/download/eca82cda-d4d7-4fe5-915a-b0880bb8de74/bizonance";
const MEDIA_UPLOAD =
  "https://media.bizonance.in/api/v1/image/upload/eca82cda-d4d7-4fe5-915a-b0880bb8de74/bizonance";

const getFullImageUrl = (src) => {
  if (!src || typeof src !== "string") return null;
  if (src.startsWith("http") || src.startsWith("data:")) return src;
  return `${MEDIA_DOWNLOAD}/${encodeURI(src.replace(/^\/+/, ""))}`;
};

function GalleryCard({ item, onEdit, onView, onDelete }) {
  const imageUrl = getFullImageUrl(item.imageUrl || item.image);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      className="group relative bg-white rounded-2xl border border-gray-200/60 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
    >
      <div className="relative w-full aspect-[4/3] bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden shrink-0 border-b border-gray-100">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={item.title}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 w-full h-full flex flex-col items-center justify-center gap-2 opacity-40">
            <ImageIcon size={28} className="text-slate-500" />
            <span className="text-xs text-slate-500 font-medium">No image</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        <div className="absolute top-3 right-3 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          {[
            {
              icon: <Pencil size={14} />,
              label: "Edit",
              onClick: () => onEdit(item.id),
              color: "hover:bg-blue-50 text-blue-600",
            },
            {
              icon: <Eye size={14} />,
              label: "View",
              onClick: () => onView(item),
              color: "hover:bg-green-50 text-green-600",
            },
            {
              icon: <Trash2 size={14} />,
              label: "Delete",
              onClick: () => onDelete(item.id),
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

      <div className="flex flex-col flex-1 p-5 gap-3">
        <div>
          <h3 className="font-bold text-base leading-snug text-gray-900 line-clamp-2 mb-2 group-hover:text-blue-600 transition-colors">
            {item.title}
          </h3>
        </div>
      </div>
    </motion.div>
  );
}

export default function GalleryAdmin() {
  const API_URL = "http://localhost:4000/api/gallery";

  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [panelOpen, setPanelOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [uploadStage, setUploadStage] = useState("");

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("gallery");

  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [initialImage, setInitialImage] = useState("");
  const [quickViewItem, setQuickViewItem] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [alert, setAlert] = useState({ show: false, type: "", message: "" });

  const fetchImages = async () => {
    try {
      setLoading(true);
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error("Failed to fetch gallery");
      const data = await res.json();
      setImages(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching gallery:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchImages();
  }, []);

  const filteredImages = images.filter(
    (img) =>
      img.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      img.category?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const closePanel = () => {
    setPanelOpen(false);
    setEditingId(null);
    setTitle("");
    setCategory("gallery");
    setSelectedFile(null);
    setPreviewUrl("");
    setInitialImage("");
  };

  const openCreatePanel = () => {
    setEditingId(null);
    setTitle("");
    setCategory("gallery");
    setSelectedFile(null);
    setPreviewUrl("");
    setInitialImage("");
    setPanelOpen(true);
  };

  const openEditPanel = (id) => {
    const item = images.find((img) => img.id === id);
    if (!item) return;

    setEditingId(item.id);
    setTitle(item.title || "");
    setCategory(item.category || "gallery");
    
    const imageSrc = item.imageUrl || item.image || "";
    setInitialImage(imageSrc);
    setPreviewUrl(getFullImageUrl(imageSrc) || "");
    
    setSelectedFile(null);
    setPanelOpen(true);
  };

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const uploadToMedia = async (file) => {
    const fd = new FormData();
    fd.append("file", file);

    let res;
    try {
      res = await fetch(MEDIA_UPLOAD, { method: "POST", body: fd });
    } catch (error) {
      throw new Error("Could not reach the media server. Check your connection and try again.");
    }

    if (!res.ok) {
      throw new Error(`Image upload failed (server returned ${res.status}). Please try again.`);
    }

    let data;
    try {
      data = await res.json();
    } catch {
      throw new Error("Media server returned an unexpected response.");
    }

    const filename = data?.uploadedImages?.[0]?.filename;
    if (!filename) {
      throw new Error("Media server didn't return an image filename. Upload may have failed.");
    }

    return filename;
  };

  const saveGalleryItem = async () => {
    if (!title.trim()) {
      setAlert({ show: true, type: "error", message: "Title is required." });
      return;
    }

    if (!editingId && !selectedFile) {
      setAlert({ show: true, type: "error", message: "Please select an image." });
      return;
    }

    try {
      setSaving(true);
      let finalImage = initialImage;

      if (selectedFile) {
        setUploadStage("Uploading image…");
        finalImage = await uploadToMedia(selectedFile);
      }

      setUploadStage("Saving post…");

      const payload = {
        title: title.trim(),
        author: "Admin",
        description: " ",
        category,
        imageUrl: finalImage || null,
        image: finalImage || null,
      };

      const method = editingId ? "PUT" : "POST";
      const url = editingId ? `${API_URL}/${editingId}` : API_URL;

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error(`Failed to save post (server returned ${res.status}).`);
      }

      setAlert({
        show: true,
        type: "success",
        message: editingId ? "Gallery post updated successfully!" : "Gallery post published successfully!",
      });
      closePanel();
      await fetchImages();
    } catch (error) {
      console.error("Error saving gallery item:", error);
      setAlert({ show: true, type: "error", message: error.message || "Something went wrong while saving." });
    } finally {
      setSaving(false);
      setUploadStage("");
    }
  };

  const handleDeleteConfirm = async () => {
    try {
      await fetch(`${API_URL}/${deleteId}`, { method: "DELETE" });
      setImages((prev) => prev.filter((img) => img.id !== deleteId));
    } catch (error) {
      console.error("Error deleting gallery item:", error);
    } finally {
      setIsDeleteModalOpen(false);
      setDeleteId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-4 bg-gray-50/60">
        <div className="w-12 h-12 rounded-2xl bg-white shadow-sm border border-gray-100 flex items-center justify-center">
          <LoaderCircle className="animate-spin text-blue-600" size={24} />
        </div>
        <p className="text-sm font-semibold text-gray-500 tracking-wide">Loading gallery...</p>
      </div>
    );
  }

  return (
    <>
      <ConfirmModal
        open={isDeleteModalOpen}
        title="Delete this gallery post?"
        message="This post will be permanently removed and cannot be recovered."
        onConfirm={handleDeleteConfirm}
        onCancel={() => setIsDeleteModalOpen(false)}
      />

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

      <AnimatePresence>
        {quickViewItem && (
          <div
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-8 bg-gray-900/90 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={`Preview: ${quickViewItem.title}`}
            onClick={() => setQuickViewItem(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              className="relative w-full max-w-4xl max-h-[88vh] flex flex-col md:flex-row rounded-xl overflow-hidden bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setQuickViewItem(null)}
                aria-label="Close preview"
                className="absolute top-4 right-4 z-50 w-8 h-8 flex items-center justify-center rounded-full bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 shadow-sm transition-colors"
              >
                <X size={16} strokeWidth={2.5} />
              </button>

              <div className="relative w-full md:w-[50%] aspect-[4/3] md:aspect-auto md:h-auto md:max-h-[88vh] shrink-0 bg-gray-900 overflow-hidden">
                {quickViewItem.imageUrl || quickViewItem.image ? (
                  <img
                    src={getFullImageUrl(quickViewItem.imageUrl || quickViewItem.image)}
                    alt={quickViewItem.title}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-blue-50 to-gray-100 text-gray-400">
                    <ImageIcon size={32} />
                    <span className="text-xs font-medium">No image</span>
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/30 to-transparent md:hidden" />
              </div>

              <div className="flex flex-col relative bg-white w-full md:w-[50%] max-h-[60vh] md:max-h-[88vh] overflow-y-auto custom-scrollbar">
                <div className="h-1.5 w-full bg-[#2563eb] shrink-0" />
                <div className="flex flex-col px-8 py-8">
                  <div className="flex flex-wrap items-center gap-2.5 mb-5 mt-2">
                    <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-gray-50 text-gray-700 border border-gray-200 text-[10px] font-semibold capitalize tracking-wide">
                      <Tag size={11} /> {quickViewItem.category || "gallery"}
                    </span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900 leading-tight mb-4">
                    {quickViewItem.title}
                  </h3>
                  <div className="mt-8 pt-5 border-t border-gray-100 grid grid-cols-2 gap-4">
                    <div>
                      <span className="block text-[10px] uppercase font-bold tracking-widest text-gray-400 mb-1.5">
                        Category
                      </span>
                      <p className="text-sm font-bold text-[#2563eb] capitalize">
                        {quickViewItem.category || "gallery"}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="px-8 py-5 border-t border-gray-100 flex gap-3 shrink-0 bg-white mt-auto">
                  <button
                    onClick={() => {
                      const id = quickViewItem.id;
                      setQuickViewItem(null);
                      openEditPanel(id);
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 text-sm font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-xl transition-colors"
                  >
                    <Pencil size={14} /> Edit post
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {panelOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.45 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-900 z-40 backdrop-blur-sm"
              onClick={closePanel}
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
                    <ImageIcon size={16} className="text-blue-600" />
                  </div>
                  <h2 className="text-lg font-bold text-gray-900">
                    {editingId ? "Edit gallery post" : "New gallery"}
                  </h2>
                </div>
                <button
                  className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-500 transition-colors focus:ring-2 focus:ring-gray-200 outline-none"
                  onClick={closePanel}
                  aria-label="Close panel"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-8 space-y-7 custom-scrollbar bg-white">
                <div className="w-full rounded-2xl overflow-hidden border border-gray-200 shadow-sm bg-white aspect-[4/3] relative group shrink-0">
                  <label className="flex flex-col items-center justify-center h-full w-full cursor-pointer bg-gray-50/50 hover:bg-gray-50 transition-colors">
                    {previewUrl ? (
                      <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                      <div className="flex flex-col items-center justify-center gap-3 text-gray-400 group-hover:text-blue-500 transition-colors">
                        <ImageIcon size={36} strokeWidth={1.5} />
                        <span className="text-sm font-medium tracking-wide">Upload image</span>
                      </div>
                    )}
                    <input type="file" className="hidden" accept="image/*" onChange={handleFileSelect} />
                  </label>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-600 uppercase tracking-widest mb-2">
                    Image Caption <span className="text-red-500">*</span>
                  </label>
                  <input
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all shadow-sm bg-white"
                    placeholder="Enter gallery title..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>

                <div className="flex flex-row items-center gap-6 pb-2">
                  <div className="flex flex-col flex-1">
                    <label className="block text-[11px] font-bold text-gray-600 uppercase tracking-widest mb-2">
                      Image Tag
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all shadow-sm bg-white appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2020%2020%22%20fill%3D%22%236B7280%22%3E%3Cpath%20fill-rule%3D%22evenodd%22%20d%3D%22M5.293%207.293a1%201%200%20011.414%200L10%2010.586l3.293-3.293a1%201%200%20111.414%201.414l-4%204a1%201%200%2001-1.414%200l-4-4a1%201%200%20010-1.414z%22%20clip-rule%3D%22evenodd%22%2F%3E%3C%2Fsvg%3E')] bg-no-repeat bg-[position:right_0.5rem_center]"
                    >
                      <option value="gallery">Gallery</option>
                      <option value="events">Events</option>
                      <option value="awards">Awards</option>
                      <option value="office">Office Culture</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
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

              <div className="px-6 py-5 border-t border-gray-100 flex gap-4 shrink-0 bg-white">
                <button
                  type="button"
                  onClick={closePanel}
                  className="flex-1 py-3 text-sm font-semibold text-gray-700 bg-transparent hover:bg-gray-50 rounded-xl transition-colors text-center border border-transparent hover:border-gray-200"
                >
                  Cancel
                </button>
                <button
                  onClick={saveGalleryItem}
                  disabled={saving}
                  className="flex-1 flex items-center justify-center gap-2 px-5 py-3 bg-[#2563eb] hover:bg-blue-700 disabled:bg-blue-400 text-white text-sm font-bold rounded-xl shadow-sm transition-all active:scale-[0.98]"
                >
                  {saving ? (
                    <>
                      <LoaderCircle size={16} className="animate-spin" />
                      {uploadStage || "Saving..."}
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

      <div className="min-h-full bg-gray-50/60 font-sans">
        <div className="max-w-[1400px] mx-auto px-6 pt-0 pb-10 space-y-8">
          <div className="bg-white p-4 rounded-[1.25rem] border border-gray-200 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 lg:gap-6 w-full lg:w-auto">
              <div className="shrink-0 min-w-[120px]">
                <h2 className="text-base font-bold text-gray-900">Gallery posts</h2>
                <p className="text-xs font-medium text-gray-400 mt-0.5">
                  Showing {filteredImages.length} of {images.length} posts
                </p>
              </div>

              <div className="hidden sm:block w-px h-8 bg-gray-100" />

              <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
                <div className="relative w-full sm:w-64">
                  <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                  <input
                    type="text"
                    placeholder="Search title or category..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-xl text-sm text-gray-800 placeholder-gray-400 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all"
                  />
                </div>
                <button
                  onClick={fetchImages}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2 border border-gray-200 text-sm text-gray-700 font-semibold rounded-xl hover:bg-gray-50 hover:text-blue-600 transition-colors shadow-sm bg-white"
                >
                  <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
                  <span>Refresh</span>
                </button>
              </div>
            </div>

            <div className="shrink-0 w-full lg:w-auto mt-2 lg:mt-0">
              <button
                onClick={openCreatePanel}
                className="w-full lg:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#2563eb] hover:bg-blue-700 text-white text-sm font-semibold rounded-xl shadow-sm hover:shadow-md transition-all active:scale-[0.98]"
              >
                <PlusCircle size={16} />
                New gallery
              </button>
            </div>
          </div>

          <AnimatePresence mode="popLayout">
            {filteredImages.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white border border-gray-200 rounded-[1.5rem] p-16 text-center shadow-sm"
              >
                <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center transform rotate-3">
                  <ImageIcon size={28} className="text-blue-500" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {searchQuery ? "No results found" : "No gallery posts yet"}
                </h3>
                <p className="text-sm text-gray-500 mb-6 max-w-md mx-auto">
                  {searchQuery
                    ? `We couldn't find anything matching "${searchQuery}". Try adjusting your search keywords.`
                    : "Your gallery is empty. Add the first image post to start building it out."}
                </p>
                {!searchQuery && (
                  <button
                    onClick={openCreatePanel}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 shadow-sm transition-all"
                  >
                    <PlusCircle size={16} />
                    Add your first post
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
                  {filteredImages.map((item) => (
                    <GalleryCard
                      key={item.id}
                      item={item}
                      onEdit={openEditPanel}
                      onView={setQuickViewItem}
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