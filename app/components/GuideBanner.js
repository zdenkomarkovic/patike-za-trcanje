"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function GuideBanner() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 w-32 sm:w-40">
      <button
        onClick={() => setVisible(false)}
        aria-label="Zatvori"
        className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[#494179] text-white text-sm flex items-center justify-center shadow-md hover:bg-[#3a3363] transition-colors"
      >
        ×
      </button>
      <Link href="/vodic-za-trkace" aria-label="Preuzmi besplatan vodič za trkače">
        <Image
          src="/uputstvo/baner.jpg"
          alt="Besplatan vodič za trkače"
          width={300}
          height={380}
          className="rounded-lg shadow-2xl w-full h-auto hover:scale-105 transition-transform"
        />
      </Link>
    </div>
  );
}
