"use client";

import { useEffect, useState } from "react";
import {
  Search,
  Inbox,
  LoaderCircle,
  Mail,
  Phone,
  RefreshCw,
  Trash2,
  CalendarDays,
} from "lucide-react";

export default function InquiriesPage() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      setLoading(true);
      const res = await fetch("http://localhost:4000/api/contact");
      const result = await res.json();
      const data = result.status === "success" ? result.data : (Array.isArray(result) ? result : []);
      setContacts(data);
    } catch (error) {
      console.error("Fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!id) return;
    if (!window.confirm("Are you sure you want to delete this inquiry?")) return;

    try {
      setContacts((prev) => prev.filter((c) => (c._id || c.id) !== id));
      const res = await fetch(`http://localhost:4000/api/contact/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Delete failed");
      fetchContacts();
    } catch (error) {
      console.error("Delete error:", error);
      alert("Failed to delete inquiry.");
      fetchContacts();
    }
  };

  const filteredContacts = contacts.filter(
    (c) =>
      c.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.phone?.includes(searchQuery)
  );

  return (
    <div className="min-h-full bg-gray-50/60 font-sans px-6 pt-0 pb-10">
      <div className="max-w-[1400px] mx-auto space-y-8">
        <div className="bg-white rounded-[1.5rem] border border-gray-200 shadow-sm overflow-hidden">
          <div className="border-b border-gray-100 bg-white px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-gray-900">All Inquiries</h2>
              <p className="text-xs text-gray-400 font-medium mt-0.5">
                Showing {filteredContacts.length} of {contacts.length} total
              </p>
            </div>
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="relative w-full sm:w-72">
                <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search name, email or phone..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition-all"
                />
              </div>
              <button
                onClick={fetchContacts}
                disabled={loading}
                className="flex items-center justify-center gap-2 px-4 py-2.5 border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors text-sm font-semibold shadow-sm"
              >
                <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
                <span className="hidden sm:inline">Refresh</span>
              </button>
            </div>
          </div>

          {loading ? (
            <div className="flex justify-center py-20"><LoaderCircle className="animate-spin text-blue-500" size={32} /></div>
          ) : filteredContacts.length === 0 ? (
            <div className="p-20 text-center text-gray-500"><Inbox size={40} className="mx-auto mb-4 text-gray-300" /> No inquiries found.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full text-left text-sm text-gray-600">
                <thead>
                  <tr className="bg-gray-50/80 border-b border-gray-100 uppercase text-[10px] font-bold text-gray-500 tracking-wider">
                    <th className="px-6 py-4">Date</th>
                    <th className="px-6 py-4">Customer</th>
                    <th className="px-6 py-4">Email</th>
                    <th className="px-6 py-4">Phone</th>
                    <th className="px-6 py-4">Interest</th>
                    <th className="px-6 py-4">Message</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filteredContacts.map((user) => {
                    const id = user._id || user.id;
                    return (
                      <tr key={id} className="hover:bg-blue-50/30 transition-colors">
                        <td className="px-6 py-4 text-[11px] font-medium text-gray-500">
                          <div className="flex items-center gap-1.5 whitespace-nowrap">
                            <CalendarDays size={12} className="text-gray-400" />
                            {new Date(user.createdAt || Date.now()).toLocaleDateString()}
                          </div>
                        </td>
                        <td className="px-6 py-4 font-bold text-gray-900">{user.name}</td>
                        <td className="px-6 py-4 text-xs">
                          <div className="flex items-center gap-1.5"><Mail size={12} className="text-gray-400"/> {user.email || "—"}</div>
                        </td>
                        <td className="px-6 py-4 text-xs">
                          <div className="flex items-center gap-1.5"><Phone size={12} className="text-gray-400"/> {user.phone || "—"}</div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-[10px] font-bold uppercase whitespace-nowrap">
                            {user.interest || "General"}
                          </span>
                        </td>
                        <td className="px-6 py-4 italic text-gray-400 text-xs">"{user.message || "No message"}"</td>
                        <td className="px-6 py-4 text-right">
                          <button onClick={() => handleDelete(id)} className="text-gray-400 hover:text-red-600 transition-colors p-2">
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}