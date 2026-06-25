"use client";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Users,
  FileText,
  Image as ImageIcon,
  LayoutDashboard,
  LoaderCircle,
  ArrowRight,
} from "lucide-react";

export default function Dashboard() {
  const navigate = useNavigate();
  const [counts, setCounts] = useState({
    inquiries: 0,
    blogs: 0,
    gallery: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    try {
      setLoading(true);

      const [resContacts, resBlogs, resGallery] = await Promise.all([
        fetch("http://localhost:4000/api/contact").catch(() => null),
        fetch("http://localhost:4000/api/blogs").catch(() => null),
        fetch("http://localhost:4000/api/gallery").catch(() => null),
      ]);

      const dataContacts = resContacts?.ok ? await resContacts.json() : [];
      const dataBlogs = resBlogs?.ok ? await resBlogs.json() : [];
      const dataGallery = resGallery?.ok ? await resGallery.json() : [];

      const inquiriesCount =
        dataContacts?.status === "success" && Array.isArray(dataContacts.data)
          ? dataContacts.data.length
          : Array.isArray(dataContacts)
            ? dataContacts.length
            : 0;

      const blogsCount = Array.isArray(dataBlogs) ? dataBlogs.length : 0;
      const galleryCount = Array.isArray(dataGallery) ? dataGallery.length : 0;

      setCounts({
        inquiries: inquiriesCount,
        blogs: blogsCount,
        gallery: galleryCount,
      });
    } catch (error) {
      console.error("Dashboard fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      label: "Total Inquiries",
      value: counts.inquiries,
      icon: Users,
      bg: "bg-blue-50",
      text: "text-blue-600",
      route: "/main/total-inquiries",
    },
    {
      label: "Total Blogs",
      value: counts.blogs,
      icon: FileText,
      bg: "bg-purple-50",
      text: "text-purple-600",
      route: "/main/total-blogs",
    },
    {
      label: "Total Gallery",
      value: counts.gallery,
      icon: ImageIcon,
      bg: "bg-emerald-50",
      text: "text-emerald-600",
      route: "/main/gallery",
    },
  ];

  if (loading) {
    return (
      <div className="flex h-full min-h-full flex-col items-center justify-center gap-4 bg-gray-50/60">
        <div className="w-12 h-12 rounded-2xl bg-white shadow-sm border border-gray-100 flex items-center justify-center">
          <LoaderCircle className="animate-spin text-blue-600" size={24} />
        </div>
        <p className="text-sm font-semibold text-gray-500">Loading dashboard...</p>
      </div>
    );
  }

  return (
      <div className="min-h-full bg-gray-50/60 font-sans">
      <div className="max-w-[1400px] mx-auto px-6 pt-0 pb-10 space-y-8">
        

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {statCards.map((card) => (
            <button
              key={card.label}
              type="button"
              onClick={() => navigate(card.route)}
              className="group bg-white p-6 rounded-[1.25rem] border border-gray-200/80 shadow-sm flex items-center justify-between text-left transition-all duration-200 cursor-pointer hover:shadow-md hover:border-gray-300"
            >
              <div className="flex items-center gap-5">
                <div
                  className={`${card.bg} ${card.text} p-4 rounded-xl border border-white shadow-sm transition-transform group-hover:scale-105`}
                >
                  <card.icon size={24} strokeWidth={2.5} />
                </div>
                <div>
                  <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">
                    {card.label}
                  </p>
                  <p className="text-3xl font-black text-gray-900 leading-none tracking-tight">
                    {card.value}
                  </p>
                </div>
              </div>

              <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                <ArrowRight size={16} strokeWidth={2.5} />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}