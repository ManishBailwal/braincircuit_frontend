"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import {
  FileText,
  FileUp,
  Sparkles,
  Trash2,
} from "lucide-react";

const MAX_FILE_SIZE = 20 * 1024 * 1024; // 20 MB

const UploadCard = () => {
  const [files, setFiles] = useState<File[]>([]);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setFiles((prev) => [...prev, ...acceptedFiles]);
  }, []);

  const {
    getRootProps,
    getInputProps,
    isDragActive,
    open,
  } = useDropzone({
    onDrop,
    multiple: true,
    noClick: true,
    noKeyboard: true,
    maxSize: MAX_FILE_SIZE,
    accept: {
      "application/pdf": [".pdf"],
    },
  });

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <section className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 p-10 backdrop-blur-3xl">
      {/* Background Glow */}
      <div className="absolute -left-20 -top-20 h-56 w-56 rounded-full bg-[#7B1E3A]/20 blur-[100px]" />
      <div className="absolute -bottom-20 -right-20 h-56 w-56 rounded-full bg-[#D14B72]/15 blur-[120px]" />

      <div className="relative z-10">
        {/* Header */}

        <div className="flex items-center gap-3">
          <Sparkles className="text-[#D14B72]" size={22} />

          <h2 className="text-2xl font-semibold text-white">
            Upload Knowledge Base
          </h2>
        </div>

        <p className="mt-2 text-gray-400">
          Upload one or more PDF documents and start asking intelligent
          questions.
        </p>

        {/* Dropzone */}

        <div
          {...getRootProps()}
          className={`group mt-10 rounded-3xl border-2 border-dashed p-14 transition-all duration-300 cursor-pointer ${
            isDragActive
              ? "border-[#D14B72] bg-[#7B1E3A]/10"
              : "border-white/10 bg-black/20 hover:border-[#D14B72]/60 hover:bg-white/[0.03]"
          }`}
        >
          <input {...getInputProps()} />

          {/* Upload Icon */}

          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-[#7B1E3A] to-[#D14B72] shadow-[0_0_40px_rgba(123,30,58,0.45)] transition-transform duration-300 group-hover:scale-110">
            <FileUp className="text-white" size={42} />
          </div>

          <h3 className="mt-8 text-center text-2xl font-semibold text-white">
            {isDragActive
              ? "Drop your PDF here"
              : "Drag & Drop your PDF"}
          </h3>

          <p className="mt-3 text-center text-gray-400">
            or browse from your computer
          </p>

          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                open();
              }}
              className="rounded-xl bg-gradient-to-r from-[#7B1E3A] to-[#D14B72] px-6 py-3 font-medium text-white shadow-[0_0_25px_rgba(123,30,58,0.4)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(123,30,58,0.6)]"
            >
              Browse Files
            </button>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300">
              PDF
            </span>

            <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300">
              Max 20 MB
            </span>

            <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300">
              Multiple Files
            </span>
          </div>
        </div>

        {/* Selected Files */}

        {files.length > 0 && (
          <div className="mt-8 rounded-3xl border border-white/10 bg-black/20 p-6 backdrop-blur-xl">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">
                Selected Files
              </h3>

              <span className="rounded-full bg-[#7B1E3A]/20 px-3 py-1 text-sm text-red-200">
                {files.length} file{files.length > 1 ? "s" : ""}
              </span>
            </div>

            <div className="space-y-3">
              {files.map((file, index) => (
                <div
                  key={`${file.name}-${index}`}
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-4"
                >
                  <div className="flex items-center gap-4">
                    <div className="rounded-xl bg-[#7B1E3A]/20 p-3">
                      <FileText
                        size={22}
                        className="text-[#D14B72]"
                      />
                    </div>

                    <div>
                      <p className="font-medium text-white">
                        {file.name}
                      </p>

                      <p className="text-sm text-gray-400">
                        {(file.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeFile(index)}
                    className="rounded-xl p-2 text-gray-400 transition-all hover:bg-red-500/10 hover:text-red-400"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>

            <button
              type="button"
              className="mt-6 w-full rounded-2xl bg-gradient-to-r from-[#7B1E3A] to-[#D14B72] py-4 text-lg font-semibold text-white transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(123,30,58,0.45)]"
            >
              Upload {files.length} File{files.length > 1 ? "s" : ""}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default UploadCard;