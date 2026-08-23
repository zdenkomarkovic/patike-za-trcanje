"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG } from "../constants/site";

const fadeVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

export default function VodicZaTrkacePage() {
  const [step, setStep] = useState("hook"); // hook -> form -> success
  const [email, setEmail] = useState("");
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const goToStep = (nextStep) => {
    setStep(nextStep);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!privacyAccepted) {
      setError("Molimo vas da prihvatite politiku privatnosti.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/vodic-za-trkace", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Greška pri slanju");
      }

      goToStep("success");
    } catch (err) {
      console.error("Greška:", err);
      setError(err.message || "Greška pri slanju. Molimo pokušajte ponovo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen secondary">
      <div className="primarybg h-20 md:h-24" />
      <div className="max-w-5xl w-full mx-auto flex items-center justify-center py-16 px-4">
        {step === "hook" && (
            <motion.div
              key="hook"
              variants={fadeVariants}
              initial="initial"
              animate="animate"
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center"
            >
              <div className="text-center lg:text-left primarytext">
                <h1 className="text-3xl md:text-4xl font-extrabold mb-6 leading-tight">
                  NE MORAŠ DA ZNAŠ SVE O PATIKAMA.
                  <br />
                  TREBA DA ZNAŠ ŠTA TEBI TREBA.
                </h1>
                <p className="text-lg mb-4">
                  Postoji stotine modela, različite tehnologije i bezbroj
                  mišljenja o tome koje su patike „najbolje“.
                </p>
                <p className="text-lg mb-8">
                  Ovaj besplatan vodič pomoći će trkaču da razume šta mu je
                  potrebno i kako da lakše pronađe patike koje odgovaraju
                  njegovom načinu trčanja.
                </p>
                <button
                  onClick={() => goToStep("form")}
                  className="bg-[#FF7A59] text-white font-semibold px-8 py-4 rounded-lg text-lg hover:bg-[#ff8a6d] transition-colors"
                >
                  FREE DOWNLOAD
                </button>
              </div>
              <div className="flex justify-center">
                <Image
                  src="/vodic-za-trkace-cover.jpg"
                  alt="Besplatan vodič za trkače"
                  width={420}
                  height={530}
                  className="rounded-lg shadow-2xl max-w-full h-auto"
                  priority
                />
              </div>
            </motion.div>
          )}

          {step === "form" && (
            <motion.div
              key="form"
              variants={fadeVariants}
              initial="initial"
              animate="animate"
              transition={{ duration: 0.3 }}
              className="max-w-md mx-auto text-center primarytext"
            >
              <h2 className="text-2xl md:text-3xl font-bold mb-3">
                PREUZMI BESPLATAN VODIČ
              </h2>
              <p className="text-lg mb-8">
                Unesi email adresu i vodič ti stiže direktno na email.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4 text-left">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  required
                  disabled={loading}
                  className="w-full px-4 py-3 rounded-lg border-2 border-[#494179] bg-white focus:outline-none focus:ring-2 focus:ring-[#494179] disabled:opacity-50"
                />

                <div className="flex items-start gap-2">
                  <input
                    type="checkbox"
                    id="privacy-checkbox"
                    checked={privacyAccepted}
                    onChange={(e) => setPrivacyAccepted(e.target.checked)}
                    required
                    disabled={loading}
                    className="mt-1 w-4 h-4 disabled:opacity-50"
                  />
                  <label htmlFor="privacy-checkbox" className="text-sm">
                    Slažem se sa{" "}
                    <Link
                      href="/politika-privatnosti"
                      className="underline hover:text-[#FF7A59] transition-colors"
                      target="_blank"
                    >
                      politikom privatnosti
                    </Link>
                  </label>
                </div>

                {error && (
                  <div className="bg-red-500 text-white py-2 px-4 rounded-lg text-sm">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#FF7A59] text-white font-semibold px-8 py-4 rounded-lg text-lg hover:bg-[#ff8a6d] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? "Šaljem..." : "POŠALJI MI VODIČ"}
                </button>
              </form>
            </motion.div>
          )}

          {step === "success" && (
            <motion.div
              key="success"
              variants={fadeVariants}
              initial="initial"
              animate="animate"
              transition={{ duration: 0.3 }}
              className="max-w-md mx-auto text-center primarytext"
            >
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                ✅ VODIČ JE NA PUTU!
              </h2>
              <p className="text-lg mb-2">
                Proveri svoj email — PDF vodič stiže uskoro.
              </p>
              <p className="text-lg mb-8">
                Ako ga ne vidiš u Inboxu, proveri Spam / Junk / Promotions
                foldere.
              </p>
              <p className="text-lg mb-6">
                Dok čekaš, zaprati nas na Instagramu:
                <br />
                <span className="font-semibold">
                  {SITE_CONFIG.company.instagram}
                </span>
              </p>
              <a
                href={SITE_CONFIG.company.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-[#FF7A59] text-white font-semibold px-8 py-4 rounded-lg text-lg hover:bg-[#ff8a6d] transition-colors"
              >
                ZAPRATI NAS
              </a>
            </motion.div>
        )}
      </div>
    </div>
  );
}
