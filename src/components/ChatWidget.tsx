"use client";

import { useState } from "react";

export default function ChatWidget() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {open && (
        <div className="mb-3 bg-white rounded-xl shadow-2xl border border-gray-200 w-80 overflow-hidden">
          <div className="bg-teal text-white px-4 py-3 flex items-center justify-between">
            <div>
              <p className="font-heading font-semibold text-sm">Peacock Bookkeeping</p>
              <p className="text-xs opacity-90">We typically reply within 2 hours</p>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close chat" className="hover:opacity-80">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
          <div className="p-4">
            <div className="bg-bg-light rounded-lg p-3 mb-3">
              <p className="text-sm text-text-dark">
                Hi! 👋 Have a question about our bookkeeping services? We&apos;d love to help.
              </p>
            </div>
            <a
              href="/contact"
              className="btn-primary text-sm text-center block w-full !py-2.5"
            >
              Send Us a Message
            </a>
            <a
              href="tel:4125550187"
              className="text-center block text-sm text-text-muted mt-2 hover:text-teal transition-colors"
            >
              Or call (412) 555-0187
            </a>
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen(!open)}
        className="bg-teal hover:bg-teal-dark text-white rounded-full w-14 h-14 flex items-center justify-center shadow-lg transition-all hover:scale-105"
        aria-label="Open chat"
      >
        {open ? (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        ) : (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
        )}
      </button>
    </div>
  );
}
