import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

const sections = [
  {
    id: "01",
    title: "MATTHEW LUCKY NATANAEL",
    subtitle: "COLLAGE STUDENT",
    label: "BIO / PROFILE",
    tagline: "GOTTA GO FAST!",
    footer: "CIHUYYYY",
    content: (
      <div className="space-y-4">
        <p className="text-neutral-300 text-xs sm:text-sm md:text-base leading-relaxed">
          Mahasiswa Fakultas Industri Kreatif Prodi Desain Komunikasi Visual Universitas Surabaya (UBAYA)
          pengalaman lebih dari satu tahun sebagai full-stack web developer.
          Berfokus pada pembangunan aplikasi web yang responsif, modular, dan
          memiliki transisi antarmuka yang halus.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-white/10 text-[11px] sm:text-xs tracking-wider">
          <div>
            <span className="text-neutral-500 block">LOCATION</span>
            <span className="text-white">Surabaya, East Java</span>
          </div>
          <div>
            <span className="text-neutral-500 block">SKILL</span>
            <span className="text-white">Photography · Videography · Illustration</span>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "02",
    title: "EDUCATION",
    subtitle: "ACADEMIC PATH",
    label: "2017 — 2024",
    tagline: "STRONG FOUNDATION",
    footer: "ALWAYS LEARNING",
    content: (
      <div className="space-y-4 sm:space-y-5">
        <div className="border-l-2 border-white pl-3 sm:pl-4">
          <span className="text-[10px] sm:text-[11px] tracking-widest text-neutral-400">
            2024 — Now
          </span>
          <h3 className="text-sm sm:text-lg font-bold text-white tracking-wide">
            Universitas Surabaya (UBAYA)
          </h3>
          <p className="text-xs sm:text-sm text-neutral-300">
            S1 Desain Komunikasi Visual (Visual Communication Design)
          </p>
        </div>
        <div className="border-l-2 border-white/30 pl-3 sm:pl-4">
          <span className="text-[10px] sm:text-[11px] tracking-widest text-neutral-400">
            2021 - 2024
          </span>
          <h3 className="text-sm sm:text-lg font-bold text-white tracking-wide">
            SMA Katolik St. Thomas Aquino
          </h3>
          <p className="text-xs sm:text-sm text-neutral-300">Tulungagung</p>
        </div>
      </div>
    ),
  },
  {
    id: "03",
    title: "HARD SKILLS",
    subtitle: "CORE ARSENAL",
    label: "FRONTEND & BACKEND",
    tagline: "BUILT TO SCALE",
    footer: "CLEAN & MODULAR",
    content: (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 sm:gap-y-3">
        {[
          { name: "React.js", level: "100%" },
          { name: "Tailwind CSS", level: "95%" },
          { name: "JavaScript", level: "90%" },
          { name: "MySQL", level: "85%" },
          { name: "HTML", level: "80%" },
          { name: "Flutter", level: "70%" },
          { name: "Laravel", level: "70%" },
          { name: "Node.js", level: "85%" },
        ].map((skill) => (
          <div key={skill.name}>
            <div className="flex justify-between text-[11px] sm:text-xs tracking-wider mb-1">
              <span className="text-white">{skill.name}</span>
              <span className="text-neutral-400">{skill.level}</span>
            </div>
            <div className="h-[3px] w-full bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-white rounded-full"
                style={{ width: skill.level }}
              />
            </div>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "04",
    title: "SELECTED WORK",
    subtitle: "FEATURED PROJECTS",
    label: "REAL WORLD APPS",
    tagline: "SHIPPED & LIVE",
    footer: "END-TO-END BUILD",
    content: (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 text-xs">
        {[
          {
            name: "Nozze",
            desc: "Platform undangan digital kustom (React, Node.js, MySQL)",
          },
          {
            name: "Trustprop",
            desc: "Platform jual, beli, dan sewa properti Surabaya",
          },
          { name: "APIKKO", desc: "Website company profile resmi perusahaan" },
          {
            name: "RT Digital",
            desc: "Landing page manajemen komunitas & Help Center",
          },
        ].map((proj) => (
          <div
            key={proj.name}
            className="p-2.5 sm:p-3 rounded-lg bg-white/5 border border-white/10 hover:border-white/30 transition"
          >
            <h4 className="font-bold text-white tracking-wider text-xs sm:text-sm mb-0.5 sm:mb-1">
              {proj.name}
            </h4>
            <p className="text-neutral-400 text-[11px] sm:text-xs leading-relaxed">
              {proj.desc}
            </p>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "05",
    title: "EXPERIENCE",
    subtitle: "CONTACT & LINKS",
    label: "OPEN TO COLLAB",
    tagline: "LET'S BUILD TOGETHER",
    footer: "EST. 2026",
    content: (
      <div className="space-y-4">
        <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
          Berpengalaman mengembangkan aplikasi web dari tahap perancangan UI/UX,
          integrasi REST API, hingga deployment hosting & database.
        </p>
        <div className="flex flex-wrap gap-2 sm:gap-3 pt-1">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="px-3.5 sm:px-4 py-2 text-[11px] sm:text-xs tracking-widest uppercase border border-white/20 text-white rounded hover:bg-white hover:text-black transition"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noreferrer"
            className="px-3.5 sm:px-4 py-2 text-[11px] sm:text-xs tracking-widest uppercase border border-white/20 text-white rounded hover:bg-white hover:text-black transition"
          >
            LinkedIn
          </a>
          <a
            href="https://instagram.com/"
            target="_blank"
            rel="noreferrer"
            className="px-3.5 sm:px-4 py-2 text-[11px] sm:text-xs tracking-widest uppercase border border-white/20 text-white rounded hover:bg-white hover:text-black transition"
          >
            Instagram
          </a>
        </div>
      </div>
    ),
  },
];

function MainMenu() {
  const [activeIndex, setActiveIndex] = useState(0); // Mulai dari kartu paling atas (01)
  const [stepDistance, setStepDistance] = useState(175);
  const isScrolling = useRef(false);
  const touchStartY = useRef(null);
  const containerRef = useRef(null);

  const handleStep = (dir) => {
    setActiveIndex((prev) => {
      const next = prev + dir;
      if (next < 0) return 0;
      if (next >= sections.length) return sections.length - 1;
      return next;
    });
  };

  // Sesuaikan jarak tumpukan kartu berdasarkan ukuran layar
  useEffect(() => {
    const updateDistance = () => {
      if (window.innerWidth < 640) {
        setStepDistance(140); // HP
      } else if (window.innerWidth < 1024) {
        setStepDistance(160); // Tablet
      } else {
        setStepDistance(185); // Desktop
      }
    };

    updateDistance();
    window.addEventListener("resize", updateDistance);
    return () => window.removeEventListener("resize", updateDistance);
  }, []);

  // Scroll wheel & keyboard
  useEffect(() => {
    const onWheel = (e) => {
      if (isScrolling.current) return;
      if (Math.abs(e.deltaY) < 20) return;

      isScrolling.current = true;
      handleStep(e.deltaY > 0 ? 1 : -1);

      setTimeout(() => {
        isScrolling.current = false;
      }, 380);
    };

    const onKeyDown = (e) => {
      if (e.key === "ArrowDown") handleStep(1);
      if (e.key === "ArrowUp") handleStep(-1);
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  // Swipe layar sentuh yang mulus & anti pull-to-refresh di HP
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleTouchStart = (e) => {
      touchStartY.current = e.touches[0].clientY;
    };

    const handleTouchMove = (e) => {
      if (touchStartY.current === null) return;
      e.preventDefault(); // Mencegah pull-to-refresh & scroll browser bawaan

      if (isScrolling.current) return;

      const diff = touchStartY.current - e.touches[0].clientY;
      if (Math.abs(diff) > 35) {
        isScrolling.current = true;
        handleStep(diff > 0 ? 1 : -1);
        touchStartY.current = e.touches[0].clientY;

        setTimeout(() => {
          isScrolling.current = false;
        }, 380);
      }
    };

    const handleTouchEnd = () => {
      touchStartY.current = null;
    };

    el.addEventListener("touchstart", handleTouchStart, { passive: true });
    el.addEventListener("touchmove", handleTouchMove, { passive: false });
    el.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      el.removeEventListener("touchstart", handleTouchStart);
      el.removeEventListener("touchmove", handleTouchMove);
      el.removeEventListener("touchend", handleTouchEnd);
    };
  }, []);

  const current = sections[activeIndex];

  return (
    <div
      ref={containerRef}
      className="relative h-[100dvh] w-full bg-[#1a1a1a] text-white overflow-hidden overscroll-none touch-none select-none font-sans"
    >
      {/* Header Ringkas Mobile & Tablet */}
      <div className="flex xl:hidden items-center justify-between absolute top-5 left-5 right-5 z-30">
        <div className="flex items-center gap-2.5">
          <span className="text-2xl font-black tracking-tighter leading-none">
            {current.id}
          </span>
          <div className="h-5 w-[1px] bg-white/30" />
          <div>
            <p className="text-[11px] font-bold tracking-wider uppercase leading-tight">
              {current.subtitle}
            </p>
            <p className="text-[9px] tracking-[0.2em] text-neutral-400 uppercase">
              {current.tagline}
            </p>
          </div>
        </div>
        <span className="text-[9px] tracking-[0.25em] text-neutral-400 uppercase">
          EST. 2026
        </span>
      </div>

      {/* Dekorasi Teks Sudut Kiri Atas (Desktop) */}
      <div className="hidden xl:flex flex-col gap-1 absolute top-10 left-10 text-[10px] tracking-[0.25em] text-neutral-400 uppercase">
        <div className="w-4 h-[1px] bg-neutral-500 mb-2" />
        <span>Bio</span>
        <span>Education</span>
        <span>Skills</span>
        <span>Projects</span>
      </div>

      {/* Dekorasi Teks Sudut Kanan Atas (Desktop) */}
      <div className="hidden xl:flex flex-col items-end gap-1 absolute top-10 right-10 text-[10px] tracking-[0.25em] text-neutral-400 uppercase">
        <span>EST.</span>
        <span>2026</span>
        <div className="w-4 h-[1px] bg-neutral-500 mt-2" />
      </div>

      {/* Panel Informasi Kiri (Desktop xl+) */}
      <div className="hidden xl:flex flex-col justify-center absolute left-10 2xl:left-14 top-1/2 -translate-y-1/2 max-w-[200px] z-20">
        <span className="text-7xl font-black tracking-tighter leading-none text-white">
          {current.id}
        </span>
        <div className="w-6 h-[1px] bg-white/40 my-4" />
        <h2 className="text-2xl font-extrabold uppercase leading-tight tracking-tight">
          {current.title}
        </h2>
        <p className="text-[10px] tracking-[0.25em] text-neutral-400 uppercase mt-3">
          {current.subtitle}
        </p>
      </div>

      {/* Panel Informasi Kanan (Desktop xl+) */}
      <div className="hidden xl:flex items-center gap-4 absolute right-10 2xl:right-14 top-1/2 -translate-y-1/2 z-20">
        <div className="w-[1px] h-20 bg-white/25" />
        <p className="text-[10px] tracking-[0.25em] text-neutral-400 uppercase max-w-[90px] leading-relaxed">
          {current.tagline}
        </p>
      </div>

      {/* Tumpukan Kartu 3D Perspective */}
      <div
        className="relative h-full w-full flex items-center justify-center px-4"
        style={{ perspective: "1200px" }}
      >
        {sections.map((item, idx) => {
          const offset = idx - activeIndex;
          const absOffset = Math.abs(offset);
          const isActive = offset === 0;

          if (absOffset > 2) return null;

          const yTranslate = offset * stepDistance;
          const rotateX = offset === 0 ? 0 : offset < 0 ? -36 : 36;
          const scale = isActive ? 1 : absOffset === 1 ? 0.84 : 0.7;
          const opacity = isActive ? 1 : absOffset === 1 ? 0.55 : 0.25;
          const zIndex = 10 - absOffset;

          return (
            <motion.div
              key={item.id}
              onClick={() => setActiveIndex(idx)}
              initial={false}
              animate={{
                y: yTranslate,
                rotateX,
                scale,
                opacity,
              }}
              transition={{
                type: "spring",
                stiffness: 220,
                damping: 26,
              }}
              style={{ zIndex, transformStyle: "preserve-3d" }}
              className={`absolute rounded-2xl border cursor-pointer transition-colors shadow-2xl ${
                isActive
                  ? "w-[92vw] sm:w-[86vw] md:w-[82vw] max-w-[780px] min-h-[300px] sm:min-h-[340px] md:min-h-[380px] max-h-[68dvh] overflow-y-auto p-5 sm:p-7 md:p-10 bg-[#262626] border-white/25"
                  : "w-[86vw] sm:w-[80vw] max-w-[540px] p-5 sm:p-6 md:p-8 bg-[#202020] border-white/10 hover:border-white/20"
              }`}
            >
              <div className="flex justify-between items-center mb-3 sm:mb-4">
                <span className="text-[9px] sm:text-[10px] tracking-[0.25em] text-neutral-400 uppercase">
                  {item.label}
                </span>
                <span className="text-[11px] sm:text-xs font-mono text-neutral-500">
                  {item.id} / 0{sections.length}
                </span>
              </div>

              <h3 className="text-lg sm:text-xl md:text-2xl font-bold tracking-tight text-white mb-3 sm:mb-4">
                {item.title}
              </h3>

              <div
                className={
                  isActive ? "opacity-100" : "opacity-40 pointer-events-none"
                }
              >
                {item.content}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Dekorasi Teks Sudut Kanan Bawah (Desktop) */}
      <div className="hidden xl:flex flex-col items-end gap-1 absolute bottom-10 right-10 text-[10px] tracking-[0.25em] text-neutral-400 uppercase">
        <span>Scroll</span>
        <span>Up / Down</span>
        <div className="w-4 h-[1px] bg-neutral-500 mt-2" />
      </div>

      {/* Navigasi Dots Bawah */}
      <div className="flex items-center gap-2.5 sm:gap-3 absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-30">
        {sections.map((s, idx) => (
          <button
            key={s.id}
            onClick={() => setActiveIndex(idx)}
            className={`h-1.5 rounded-full transition-all ${
              idx === activeIndex
                ? "w-8 bg-white"
                : "w-2 bg-white/30 hover:bg-white/60"
            }`}
            aria-label={`Go to ${s.title}`}
          />
        ))}
      </div>
    </div>
  );
}

export default MainMenu;
