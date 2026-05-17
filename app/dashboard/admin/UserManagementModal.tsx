"use client";

import { useState } from "react";
import { Users, X, Search, Shield, UserCheck, Mail, Briefcase, Plus } from "lucide-react";

export default function UserManagementModal({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const users = [
    { id: "u-1", name: "Marcus Johnson", role: "Employee", designation: "Senior Account Executive", dept: "Enterprise Sales", status: "Active" },
    { id: "u-2", name: "Elena Rodriguez", role: "Employee", designation: "Sales Operations Analyst", dept: "Sales Operations", status: "Active" },
    { id: "u-3", name: "Rachel Zane", role: "Manager", designation: "Enterprise Sales Director", dept: "Enterprise Sales", status: "Active" },
    { id: "u-4", name: "Victor Vance", role: "Manager", designation: "Lead Cloud Architect", dept: "Cloud Infrastructure", status: "Active" },
    { id: "u-5", name: "David Chen", role: "Manager", designation: "VP of Enterprise Sales", dept: "Enterprise Sales", status: "Active" },
    { id: "u-6", name: "Sarah Jenkins", role: "Executive", designation: "Chief Executive Officer", dept: "Executive", status: "Active" },
  ];

  const filteredUsers = users.filter(u => u.name.toLowerCase().includes(searchTerm.toLowerCase()) || u.designation.toLowerCase().includes(searchTerm.toLowerCase()) || u.dept.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <>
      <div onClick={() => setIsOpen(true)} className="cursor-pointer h-full font-sans">
        {children}
      </div>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in font-sans">
          <div className="w-full max-w-4xl rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-2xl relative overflow-hidden flex flex-col max-h-[90vh]">
            <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
            
            <header className="flex justify-between items-center mb-6 border-b border-slate-800 pb-4 flex-none font-sans font-bold">
              <div className="flex items-center gap-3 font-sans font-bold">
                <div className="h-10 w-10 rounded-xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-400 font-sans font-bold">
                  <Users className="h-5 w-5" />
                </div>
                <div className="font-sans font-bold font-sans font-bold">
                  <h3 className="text-xl font-extrabold text-white tracking-tight font-sans font-bold font-sans font-bold font-sans font-bold">Organization User Directory (24 Active Employees)</h3>
                  <p className="text-slate-400 text-xs font-sans font-normal font-sans font-normal">Manage employee roles, reporting structures, and system access</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-xl p-2 bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-400 transition-colors cursor-pointer font-sans"
              >
                <X className="h-5 w-5" />
              </button>
            </header>

            <div className="mb-6 flex flex-col sm:flex-row gap-4 items-center justify-between flex-none font-sans font-semibold">
              <div className="relative w-full sm:w-80 font-sans font-semibold font-sans font-semibold">
                <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400 font-sans font-semibold font-sans font-semibold" />
                <input
                  type="text"
                  placeholder="Search by name, role, or department..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full rounded-xl border border-slate-800 bg-slate-950 pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none focus:border-purple-500 font-sans shadow-inner font-semibold font-sans"
                />
              </div>

              <button
                type="button"
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl font-bold text-sm bg-purple-600 hover:bg-purple-500 text-white shadow-lg shadow-purple-500/25 flex items-center justify-center gap-2 transition-all cursor-pointer font-sans font-bold"
              >
                <Plus className="h-4 w-4 flex-none" />
                <span>Onboard New User</span>
              </button>
            </div>

            <div className="overflow-y-auto flex-1 font-sans font-normal border border-slate-800 rounded-2xl bg-slate-950">
              <table className="min-w-full divide-y divide-slate-800 text-sm font-sans">
                <thead className="bg-slate-900/80 text-slate-400 uppercase tracking-wider text-xs font-mono sticky top-0 z-10 font-bold font-mono">
                  <tr>
                    <th className="px-6 py-3.5 text-left font-semibold">Employee</th>
                    <th className="px-6 py-3.5 text-left font-semibold">System Role</th>
                    <th className="px-6 py-3.5 text-left font-semibold">Department</th>
                    <th className="px-6 py-3.5 text-left font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80 bg-slate-950 font-sans font-normal">
                  {filteredUsers.map((u) => (
                    <tr key={u.id} className="hover:bg-slate-900/50 transition-colors font-sans font-normal">
                      <td className="px-6 py-4 whitespace-nowrap font-sans font-normal">
                        <div className="font-bold text-white text-base font-sans font-bold">{u.name}</div>
                        <div className="text-slate-500 font-mono text-xs font-sans font-normal">{u.designation}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap font-sans font-normal">
                        <span className={`px-2.5 py-1 rounded-lg text-xs font-bold font-mono border font-sans ${
                          u.role === "Executive" ? "bg-indigo-500/10 text-indigo-300 border-indigo-500/30 font-bold" :
                          u.role === "Manager" ? "bg-purple-500/10 text-purple-300 border-purple-500/30 font-bold" :
                          "bg-slate-800 text-slate-300 border-slate-700 font-bold"
                        }`}>
                          {u.role}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-slate-300 text-xs font-semibold font-sans">
                        {u.dept}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap font-sans">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-mono font-bold font-mono">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse font-mono font-bold font-mono" />
                          {u.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <footer className="mt-6 pt-4 border-t border-slate-800 flex justify-between items-center flex-none font-sans font-bold">
              <span className="text-xs text-slate-400 font-mono font-semibold font-sans font-bold font-semibold font-mono">Showing {filteredUsers.length} of 24 Total Employees</span>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="px-6 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm transition-all shadow-md cursor-pointer font-sans font-bold"
              >
                Close Directory
              </button>
            </footer>
          </div>
        </div>
      )}
    </>
  );
}
