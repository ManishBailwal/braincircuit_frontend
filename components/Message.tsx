"use client";

import {
  Bot,
  Copy,
  FileText,
  User,
  Check,
} from "lucide-react";
import { useState } from "react";

interface MessageProps {
  role: "user" | "assistant";
  content: string;
  source?: string;
  timestamp?: string;
}

const Message = ({
  role,
  content,
  source,
  timestamp,
}: MessageProps) => {
  const [copied, setCopied] = useState(false);

  const copyMessage = async () => {
    await navigator.clipboard.writeText(content);

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 1500);
  };

  const isAssistant = role === "assistant";

  return (
    <div
      className={`flex ${
        isAssistant ? "justify-start" : "justify-end"
      }`}
    >
      <div
        className={`flex max-w-[85%] gap-4 ${
          isAssistant ? "" : "flex-row-reverse"
        }`}
      >
        {/* Avatar */}

        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${
            isAssistant
              ? "bg-gradient-to-br from-[#7B1E3A] to-[#D14B72]"
              : "bg-white/10"
          }`}
        >
          {isAssistant ? (
            <Bot className="text-white" size={22} />
          ) : (
            <User className="text-white" size={22} />
          )}
        </div>

        {/* Bubble */}

        <div
          className={`rounded-3xl border p-5 backdrop-blur-xl ${
            isAssistant
              ? "border-white/10 bg-white/5"
              : "border-[#D14B72]/20 bg-[#7B1E3A]/15"
          }`}
        >
          {/* Header */}

          <div className="flex items-center justify-between gap-6">

            <div>

              <p className="font-semibold text-white">
                {isAssistant ? "AI Assistant" : "You"}
              </p>

              {timestamp && (
                <p className="mt-1 text-xs text-gray-500">
                  {timestamp}
                </p>
              )}

            </div>

            {isAssistant && (
              <button
                onClick={copyMessage}
                className="rounded-xl p-2 transition hover:bg-white/10"
              >
                {copied ? (
                  <Check
                    size={18}
                    className="text-green-400"
                  />
                ) : (
                  <Copy
                    size={18}
                    className="text-gray-400"
                  />
                )}
              </button>
            )}

          </div>

          {/* Content */}

          <div className="mt-5 whitespace-pre-wrap leading-8 text-gray-200">
            {content}
          </div>

          {/* Source */}

          {source && (
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#7B1E3A]/40 bg-[#7B1E3A]/15 px-4 py-2">

              <FileText
                size={15}
                className="text-[#D14B72]"
              />

              <span className="text-sm text-red-200">
                {source}
              </span>

            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Message;