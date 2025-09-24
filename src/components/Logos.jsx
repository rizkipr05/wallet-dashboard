import { useMemo } from "react";

/**
 * Helper Simple Icons (bebas CORS)
 * ganti warna kalau mau, mis. "ffffff" / "7c5cff"
 */
const SI = (name, color = "e9eef5") => `https://cdn.simpleicons.org/${name}/${color}`;

/**
 * Sumber multi-fallback per brand:
 * 1) local:  /logos/{key}.svg      ← letakkan di /public/logos
 * 2) cdn1:   Simple Icons
 * 3) cdn2:   alternatif (kalau ada)
 */
const LOGO_SOURCES = [
  {
    key: "ethereum",
    label: "Ethereum",
    local: "/logos/ethereum.svg",
    cdn1: SI("ethereum"),
  },
  {
    key: "polygon",
    label: "Polygon",
    local: "/logos/polygon.svg",
    cdn1: SI("polygon"),
  },
  {
    key: "base",
    label: "Base",
    local: "/logos/base.svg",
    cdn1: SI("base"), // jika tak muncul, tambahkan /logos/base.svg di public
  },
  {
    key: "arbitrum",
    label: "Arbitrum",
    local: "/logos/arbitrum.svg",
    cdn1: SI("arbitrum"),
  },
  {
    key: "optimism",
    label: "Optimism",
    local: "/logos/optimism.svg",
    cdn1: SI("optimism"),
  },
  {
    key: "clerk",
    label: "Clerk",
    local: "/logos/clerk.svg",
    cdn1: SI("clerk"), // kadang tidak ada; siapkan fallback avatar GitHub
    cdn2: "https://avatars.githubusercontent.com/u/64392136?s=200&v=4",
  },
];

export default function Logos() {
  // Gandakan beberapa kali supaya marquee looping mulus
  const items = useMemo(() => [...LOGO_SOURCES, ...LOGO_SOURCES, ...LOGO_SOURCES], []);

  // Ketika gambar gagal load, ganti ke source berikutnya; kalau habis → tampilkan caption saja
  const handleImgError = (e) => {
    const img = e.currentTarget;
    const wrap = img.closest(".logo-item");

    const order = ["data-local", "data-cdn1", "data-cdn2"];
    const used = img.dataset.used || "data-local";
    const currentIdx = order.indexOf(used);
    const nextKey = order[currentIdx + 1];

    if (nextKey && img.getAttribute(nextKey)) {
      img.src = img.getAttribute(nextKey);
      img.dataset.used = nextKey;
    } else {
      // Semua sumber gagal → sembunyikan img, biarkan caption tampil
      img.style.display = "none";
      wrap?.classList.add("logo--fallback");
    }
  };

  return (
    <section className="container" style={{ padding: "56px 0" }}>
      <div className="logo-wrap" aria-label="Supported networks and services">
        <div className="logo-track">
          {items.map((it, i) => (
            <figure className="logo-item" key={`${it.key}-${i}`} title={it.label}>
              <img
                src={it.local}                 // mulai dari local (paling stabil)
                data-used="data-local"
                data-local={it.local}
                data-cdn1={it.cdn1 || ""}
                data-cdn2={it.cdn2 || ""}
                alt={it.label}
                height={40}
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={handleImgError}
              />
              <figcaption className="logo-caption">{it.label}</figcaption>
            </figure>
          ))}
        </div>

        {/* edge gradients */}
        <div className="logo-fade left" />
        <div className="logo-fade right" />
      </div>
    </section>
  );
}
