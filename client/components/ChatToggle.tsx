import { useState } from "react";
import { cn } from "@/lib/utils";
import { Chat } from "./Chat";

export function ChatToggle() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Chat Toggle Button - Mobile Only */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="xl:hidden fixed bottom-4 right-4 z-50 w-14 h-14 bg-rusty-gold rounded-full flex items-center justify-center shadow-lg"
      >
        <svg className="w-6 h-6 text-rusty-dark" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
        <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#FF4A59] rounded-full text-white text-xs flex items-center justify-center">
          39
        </span>
      </button>

      {/* Mobile Chat Overlay */}
      {isOpen && (
        <>
          <div 
            className="xl:hidden fixed inset-0 bg-black/50 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="xl:hidden fixed right-0 top-0 bottom-0 z-40">
            <Chat />
          </div>
        </>
      )}
    </>
  );
}
