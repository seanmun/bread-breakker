"use client";

import { useState } from "react";

interface WaitlistButtonProps {
  variant?: "primary" | "secondary";
  fullWidth?: boolean;
  className?: string;
}

export default function WaitlistButton({
  variant = "primary",
  fullWidth = false,
  className = ""
}: WaitlistButtonProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const buttonClasses = variant === "primary"
    ? "bg-orange-600 text-white hover:bg-orange-700"
    : "border-2 border-orange-600 text-orange-600 hover:bg-orange-50";

  const widthClass = fullWidth ? "w-full" : "";

  return (
    <>
      <button
        onClick={() => setIsModalOpen(true)}
        className={`${buttonClasses} ${widthClass} px-8 py-3 rounded-lg text-lg font-semibold transition ${className}`}
      >
        Join Waitlist
      </button>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-8 relative">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="text-center">
              <div className="text-6xl mb-4">🍞</div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Coming Soon!</h2>
              <p className="text-gray-600 mb-6">
                We're cooking up something special. Bread Breakker will be ready to serve soon.
                Check back later!
              </p>
              <button
                onClick={() => setIsModalOpen(false)}
                className="bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-700 transition"
              >
                Got It
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
