"use client";

import { Bot, SendHorizontal, Sparkles } from "lucide-react";
import { useState } from "react";

const ChatBox = () => {
  const [question, setQuestion] = useState("");

  return (
    <section className="relative flex h-[700px] flex-col overflow-hidden rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-3xl">

      {/* Background Glow */}
      <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#7B1E3A]/20 blur-[120px]" />
      <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[#D14B72]/10 blur-[120px]" />

      <div className="relative flex h-full flex-col">

        {/* ================= Header ================= */}

        <div className="border-b border-white/10 p-6">

          <div className="flex items-center gap-4">

            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7B1E3A] to-[#D14B72] shadow-[0_0_30px_rgba(123,30,58,0.35)]">

              <Bot className="text-white" size={28} />

            </div>

            <div>

              <h2 className="text-2xl font-semibold text-white">
                AI Assistant
              </h2>

              <p className="mt-1 text-sm text-gray-400">
                Ask anything about your uploaded documents.
              </p>

            </div>

          </div>

        </div>

        {/* ================= Messages ================= */}

        <div className="flex flex-1 items-center justify-center px-8">

          <div className="max-w-lg text-center">

            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-[#7B1E3A]/30 to-[#D14B72]/20">

              <Sparkles
                size={42}
                className="text-[#D14B72]"
              />

            </div>

            <h3 className="mt-8 text-3xl font-semibold text-white">
              Start a Conversation
            </h3>

            <p className="mt-4 leading-7 text-gray-400">
              Upload one or more PDF documents and ask questions in natural
              language. The assistant will search your documents and generate
              accurate answers using Retrieval-Augmented Generation (RAG).
            </p>

          </div>

        </div>

        {/* ================= Input ================= */}

        <div className="border-t border-white/10 p-6">

          <div className="flex items-end gap-4">

            <textarea
              rows={2}
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Ask anything about your documents..."
              className="min-h-[60px] flex-1 resize-none rounded-2xl border border-white/10 bg-black/30 px-5 py-4 text-white placeholder:text-gray-500 outline-none transition-all focus:border-[#D14B72]/60 focus:ring-2 focus:ring-[#7B1E3A]/30"
            />

            <button
              className="flex h-[60px] w-[60px] items-center justify-center rounded-2xl bg-gradient-to-br from-[#7B1E3A] to-[#D14B72] shadow-[0_0_30px_rgba(123,30,58,0.45)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(123,30,58,0.7)]"
            >
              <SendHorizontal
                size={22}
                className="text-white"
              />
            </button>

          </div>

          <p className="mt-3 text-center text-xs text-gray-500">
            AI responses are generated using the information available in your uploaded documents.
          </p>

        </div>

      </div>

    </section>
  );
};

export default ChatBox;