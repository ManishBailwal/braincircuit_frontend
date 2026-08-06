"use client";

import {
  FileText,
  Trash2,
  CheckCircle2,
  CalendarDays,
  Layers3,
} from "lucide-react";

const documents = [
  {
    id: 1,
    name: "Operating Systems.pdf",
    pages: 84,
    chunks: 46,
    uploadedAt: "Today",
    status: "Ready",
  },
  {
    id: 2,
    name: "Database Management.pdf",
    pages: 61,
    chunks: 34,
    uploadedAt: "Yesterday",
    status: "Ready",
  },
  {
    id: 3,
    name: "Java Notes.pdf",
    pages: 127,
    chunks: 72,
    uploadedAt: "2 days ago",
    status: "Ready",
  },
];

const DocumentsList = () => {
  return (
    <section className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 p-6 backdrop-blur-3xl">
      {/* Background Glow */}
      <div className="absolute -left-24 top-0 h-44 w-44 rounded-full bg-[#7B1E3A]/20 blur-[90px]" />

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-white">
              Uploaded Documents
            </h2>

            <p className="mt-1 text-sm text-gray-400">
              Manage your knowledge base
            </p>
          </div>

          <div className="rounded-xl border border-[#7B1E3A]/30 bg-[#7B1E3A]/15 px-3 py-1.5">
            <span className="text-sm font-medium text-red-200">
              {documents.length}
            </span>
          </div>
        </div>

        {/* Documents */}
        <div className="mt-6 space-y-4">
          {documents.map((doc) => (
            <div
              key={doc.id}
              className="group rounded-3xl border border-white/10 bg-black/20 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#D14B72]/50 hover:bg-white/[0.04] hover:shadow-[0_0_35px_rgba(123,30,58,0.20)]"
            >
              {/* Top */}
              <div className="flex items-start justify-between">
                <div className="flex gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7B1E3A] to-[#D14B72] shadow-lg">
                    <FileText size={26} className="text-white" />
                  </div>

                  <div>
                    <h3 className="line-clamp-1 text-base font-semibold text-white">
                      {doc.name}
                    </h3>

                    <div className="mt-2 flex items-center gap-2 text-sm text-green-400">
                      <CheckCircle2 size={16} />

                      {doc.status}
                    </div>
                  </div>
                </div>

                <button className="rounded-xl p-2 text-gray-500 transition-all hover:bg-red-500/10 hover:text-red-400">
                  <Trash2 size={18} />
                </button>
              </div>

              {/* Divider */}
              <div className="my-5 h-px bg-white/10" />

              {/* Stats */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                  <div className="flex items-center gap-2 text-gray-400">
                    <Layers3 size={16} />

                    <span className="text-xs uppercase tracking-wider">
                      Chunks
                    </span>
                  </div>

                  <p className="mt-2 text-lg font-semibold text-white">
                    {doc.chunks}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                  <div className="flex items-center gap-2 text-gray-400">
                    <CalendarDays size={16} />

                    <span className="text-xs uppercase tracking-wider">
                      Uploaded
                    </span>
                  </div>

                  <p className="mt-2 text-sm font-medium text-white">
                    {doc.uploadedAt}
                  </p>
                </div>
              </div>

              {/* Footer */}
              <div className="mt-5 flex items-center justify-between">
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-gray-300">
                  {doc.pages} Pages
                </span>

                <span className="text-xs tracking-wide text-[#D14B72] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  Ready for AI Search →
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DocumentsList;