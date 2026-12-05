"use client";

import { useState } from "react";

export default function CarrotButton() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => setVisible(false)}
      aria-label="پنهان کردن دکمه هویج"
      title="برای پنهان شدن کلیک کن"
      className="fixed bottom-6 right-4 z-[9998] flex h-12 w-12 items-center justify-center rounded-full border border-orange-200 bg-white text-2xl shadow-lg transition hover:scale-110 hover:bg-orange-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
    >
      <span aria-hidden="true">🥕</span>
    </button>
  );
}
