"use client";
import { useEffect } from "react";

const WA_URL = "https://wa.me/919150190729?text=" + encodeURIComponent("Hello StationX! I'd like to place a pre-order.");

export default function ClosedOverlay() {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 backdrop-blur-md px-4 py-6 overflow-y-auto" role="dialog" aria-modal="true" aria-labelledby="upgrade-title">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-6 sm:p-8 text-center my-auto">
        <h2 id="upgrade-title" className="text-2xl sm:text-3xl font-bold text-gray-900 font-[var(--font-playfair)] mb-4">We&apos;re creating something new! ✨</h2>

        <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-3">
          StationX is currently upgrading its website to bring you an expanded range of printing, stationery, stickers and personalized creative products.
        </p>

        <p className="text-gray-900 font-semibold text-sm sm:text-base mb-3">We&apos;re still accepting orders through WhatsApp.</p>

        <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-3">
          All orders are processed on a pre-order basis, subject to availability and confirmed delivery timelines.
        </p>

        <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-5">
          Our website will be back with a fresh look and more products.
        </p>

        <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="block w-full bg-orange-500 text-white py-3 rounded-full font-semibold hover:bg-orange-600 transition">
          Contact us on WhatsApp: +91 91501 90729
        </a>

        <p className="text-gray-500 text-xs sm:text-sm mt-5">Thank you for supporting StationX ❤️.</p>
      </div>
    </div>
  );
}