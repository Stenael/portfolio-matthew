import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const experiences = [
  {
    title: "AURA AWARDS 2026",
    desc: "Menjadi Koordinator untuk divisi PDD pada acara talkshow, awarding dan malam apresiasi untuk mahasiswa UBAYA yang bernama AURA AWARDS.",
  },
  {
    title: "MOB UBAYA 2026",
    desc: "Menjadi Wakil koordinator mahasiswa untuk divisi MAPING (Mahasiswa Pendamping) untuk MOB UBAYA 2026.",
  },
  {
    title: "BEM UBAYA 26/27",
    desc: "Menjadi Menteri untuk kementrian KOMINFO pada organisasi mahasiswa Badan Eksekutif Mahasiswa Universitas Surabaya.",
  },
  {
    title: "SANDYAKALA EXHIBITION",
    desc: "PIC Protokoler untuk acara grand launching prodi Desain Komunikasi Visual sekaligus National Exhibition yang diadakan di balai pemuda",
  },
  {
    title: "INNER GLOW 2025",
    desc: "Wakoor untuk divisi sponsorship pada acara talk show tentang kesehatan mental yaitu INNER GLOW yang diadakan di universitas surabaya",
  },
  {
    title: "MOB UBAYA 2025",
    desc: "Koor Mahasiswa untuk divisi Rector Cup, dan menjadi koor termuda pada MOB UBAYA 2025",
  },
  {
    title: "KEGIATAN SINERGITAS FIK X DPRD",
    desc: "Anggota Keamanan pada event SINERGITAS yang diadakan oleh FIK dan DPRD",
  },
  {
    title: "MPM UBAYA 2025/2026",
    desc: "Koordinator untuk divisi advokasi didalam organisasi tingkat universitas di UBAYA",
  },
  {
    title: "PELATIHAN AUDIT ORMAWA",
    desc: "Koordinator untuk divisi PDD di event pelatihan audit yang diadakan oleh MPM dan BEM UBAYA",
  },
  {
    title: "UBAYA GRADUATION SHOW",
    desc: "Menjadi anggota dalam divisi keamanan pada Graduation Show untuk desain fashion UBAYA yang diadakan di Tunjungan Plaza",
  },
  {
    title: "KONGRES MAHASISWA 2025",
    desc: "Menjadi wakil koordinator PDD untuk event Kongres mahaasiswa yang diadakan oleh MPM UBAYA di UBAYA.",
  },
  {
    title: "STUDI BANDING MM UNTAR 2025",
    desc: "Menjadi Koordinator divisi PDD untuk event yang diadakan oleh MPM UBAYA dan MM UNTAR JAKARTA",
  },
  {
    title: "PENGABDIAN MASYARAKAT UPUD JOMBANG",
    desc: "Menjadi mahasiswa pembantu dalam hal desain pada kegiatan pengabdian masyarakat yang ber lokasi di jombang",
  },
  {
    title: "SUARA MAHASISWA 2026",
    desc: "Menjadi ketua pelaksana event suara mahasiswa yang menjadi event wajib dari MPM UBAYA, event ini terdiri dari sosialisasi, roadshow, dan juga main event",
  },
  {
    title: "UNNO FEST VOL 7",
    desc: "Menjadi anggota divisi acara pada event yang bernama unno fest, event dari unit UIH UBAYA",
  },
  {
    title: "CREATIVE VISUAL COMPETITION 3",
    desc: "Menjadi anggota PDD di event yang dibuat oleh FIK sebagai ajang kompetisi untuk anak SMA",
  },
  {
    title: "UBAYA GOT TALENT 2026",
    desc: "Menjadi Koordinator untuk divisi PDD pada event UBAYA GOT TALENT dibawah naungan BEM UBAYA.",
  },
  {
    title: "NCFS FUTSAL SERIES 2026",
    desc: "Menjadi anggota dalam photoshoot untuk event ncfs futsal series region surabaya",
  },
  {
    title: "LIMA UNIFEST / UBAYA GAMES 2026",
    desc: "Menjadi Koordinator Lapangan desain poster dan menjadi PIC Art fest sebuah pameran untuk hasil karya seni dalam perlombaan.",
  },
];

// Sesuaikan nama file gambar dengan yang ada di dalam folder public/ kamu
const workCategories = [
  {
    id: "photography",
    name: "Photography",
    short: "Visual Storytelling & Street Shots",
    folder: "/photography/",
    items: [
      { title: "Photo 01", file: "/photography/1.jpeg" },
      { title: "Photo 02", file: "/photography/2.jpeg" },
      { title: "Photo 03", file: "/photography/3.jpeg" },
      { title: "Photo 04", file: "/photography/4.jpeg" },
      { title: "Photo 05", file: "/photography/5.jpeg" },
    ],
  },
  {
    id: "illustration",
    name: "Illustration",
    short: "Digital Art & Character Design",
    folder: "/illustration/",
    items: [
      { title: "Illustration 01", file: "/illustration/1.jpeg" },
      { title: "Illustration 02", file: "/illustration/2.jpeg" },
      { title: "Illustration 03", file: "/illustration/3.jpeg" },
      { title: "Illustration 04", file: "/illustration/4.jpeg" },
      { title: "Illustration 05", file: "/illustration/5.jpeg" },
    ],
  },
  {
    id: "sosmed",
    name: "Design Graphic Sosmed",
    short: "Feeds, Posters & Social Campaigns",
    folder: "/design-graphic-sosmed/",
    items: [
      { title: "Design 01", file: "/design-graphic-sosmed/1.jpeg" },
      { title: "Design 02", file: "/design-graphic-sosmed/2.jpeg" },
    ],
  },
];

// Komponen khusus galeri Selected Work (Photography, Illustration, Design Graphic Sosmed)
function SelectedWorkGallery({ onPreview }) {
  const [activeCat, setActiveCat] = useState(workCategories[0].id);
  const currentCat = workCategories.find((c) => c.id === activeCat);

  return (
    <div
      onWheel={(e) => e.stopPropagation()}
      onTouchMove={(e) => e.stopPropagation()}
      className="space-y-4"
    >
      {/* Tab Kategori dengan Animasi Active Pill */}
      <div className="flex flex-wrap gap-2">
        {workCategories.map((cat) => {
          const isSelected = cat.id === activeCat;
          return (
            <button
              key={cat.id}
              onClick={(e) => {
                e.stopPropagation();
                setActiveCat(cat.id);
              }}
              className={`relative px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-medium tracking-wider uppercase transition-colors cursor-pointer ${
                isSelected
                  ? "text-black"
                  : "text-neutral-400 border border-white/15 hover:border-white/40 hover:text-white"
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="activeWorkTab"
                  transition={{ type: "spring", stiffness: 320, damping: 28 }}
                  className="absolute inset-0 bg-white rounded-full -z-10"
                />
              )}
              {cat.name}
            </button>
          );
        })}
      </div>

      {/* Info Singkat Kategori */}
      <div className="flex items-center justify-between text-[10px] sm:text-[11px] text-neutral-400 tracking-widest uppercase border-b border-white/10 pb-2">
        <span>{currentCat.short}</span>
        <span className="font-mono text-neutral-500">
          {currentCat.items.length} Works
        </span>
      </div>

      {/* Grid Foto dengan Transisi AnimatePresence */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentCat.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 max-h-[34dvh] sm:max-h-[240px] overflow-y-auto pr-1 touch-pan-y overscroll-contain"
        >
          {currentCat.items.map((item, idx) => (
            <motion.button
              key={item.file}
              type="button"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.05, duration: 0.25 }}
              whileHover={{ y: -3, scale: 1.02 }}
              onClick={(e) => {
                e.stopPropagation();
                onPreview({ ...item, category: currentCat.name });
              }}
              className="group relative aspect-[4/5] rounded-xl overflow-hidden bg-white/5 border border-white/10 hover:border-white/40 transition-colors cursor-pointer text-left"
            >
              <img
                src={item.file}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-2.5">
                <span className="text-[10px] sm:text-[11px] font-semibold tracking-wider text-white uppercase">
                  {item.title}
                </span>
              </div>
            </motion.button>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function MainMenu() {
  const [activeIndex, setActiveIndex] = useState(0); // Mulai dari kartu paling atas (01)
  const [stepDistance, setStepDistance] = useState(175);
  const [previewImage, setPreviewImage] = useState(null);
  const isScrolling = useRef(false);
  const touchStartY = useRef(null);
  const containerRef = useRef(null);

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
            Mahasiswa Fakultas Industri Kreatif Prodi Desain Komunikasi Visual
            Universitas Surabaya (UBAYA) dengan berbagai pengalaman organisasi
            dan event selama menjalani masa kuliah.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-white/10 text-[11px] sm:text-xs tracking-wider">
            <div>
              <span className="text-neutral-500 block">LOCATION</span>
              <span className="text-white">Surabaya, East Java</span>
            </div>
            <div>
              <span className="text-neutral-500 block">SKILL</span>
              <span className="text-white">
                Photography · Videography · Illustration
              </span>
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
      subtitle: "CORE SKKILL",
      label: "HARD SKILL",
      tagline: "BUILT TO SCALE",
      footer: "CLEAN & MODULAR",
      content: (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 sm:gap-y-3">
          {[
            { name: "Photography", level: "100%" },
            { name: "Videography", level: "95%" },
            { name: "Illustration", level: "90%" },
            { name: "Design Graphic - Social Media", level: "85%" },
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
      title: "SOFT SKILLS",
      subtitle: "KEMAMPUAN",
      label: "SOFT SKILL",
      tagline: "BUILT TO SCALE",
      footer: "PERSONAL TRAITS",
      content: (
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          {["Kreatif", "Komunikatif", "Leadership", "Teamwork."].map(
            (skill) => (
              <li
                key={skill}
                className="flex items-center gap-3 p-3.5 sm:p-4 rounded-xl bg-white/5 border border-white/10 hover:border-white/25 transition"
              >
                <span className="h-2 w-2 rounded-full bg-white shrink-0" />
                <span className="text-sm sm:text-base font-medium tracking-wide text-white">
                  {skill}
                </span>
              </li>
            ),
          )}
        </ul>
      ),
    },
    {
      id: "05",
      title: "SELECTED WORK",
      subtitle: "FEATURED WORKS",
      label: "CREATIVE PORTFOLIO",
      tagline: "VISUAL & DESIGN",
      footer: "CLICK TO PREVIEW",
      content: <SelectedWorkGallery onPreview={setPreviewImage} />,
    },
    {
      id: "06",
      title: "EXPERIENCE",
      subtitle: "PENGALAMAN",
      label: "ORGANISASI & EVENT",
      tagline: "ALL JOURNEY",
      footer: "EST. 2026",
      content: (
        <div
          onWheel={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.stopPropagation()}
          className="max-h-[42dvh] sm:max-h-[280px] overflow-y-auto pr-2 touch-pan-y overscroll-contain grid grid-cols-1 md:grid-cols-2 gap-3"
        >
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="p-3 rounded-lg bg-white/5 border border-white/10 hover:border-white/25 transition"
            >
              <h4 className="font-bold text-white tracking-wide text-xs sm:text-sm mb-1">
                {exp.title}
              </h4>
              <ul className="list-disc list-inside text-neutral-300 text-[11px] sm:text-xs leading-relaxed">
                <li>{exp.desc}</li>
              </ul>
            </div>
          ))}
        </div>
      ),
    },
  ];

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
      if (previewImage || isScrolling.current) return;
      if (Math.abs(e.deltaY) < 20) return;

      isScrolling.current = true;
      handleStep(e.deltaY > 0 ? 1 : -1);

      setTimeout(() => {
        isScrolling.current = false;
      }, 380);
    };

    const onKeyDown = (e) => {
      if (e.key === "Escape" && previewImage) {
        setPreviewImage(null);
        return;
      }
      if (previewImage) return;
      if (e.key === "ArrowDown") handleStep(1);
      if (e.key === "ArrowUp") handleStep(-1);
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [previewImage]);

  // Swipe layar sentuh yang mulus & anti pull-to-refresh di HP
  // Swipe layar sentuh: 1 swipe = 1 kartu (anti lompat & anti pull-to-refresh)
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleTouchStart = (e) => {
      if (previewImage) return;
      touchStartY.current = e.touches[0].clientY;
    };

    const handleTouchMove = (e) => {
      if (previewImage || touchStartY.current === null) return;
      // Cegah scroll bawaan & pull-to-refresh browser HP
      e.preventDefault();
    };

    const handleTouchEnd = (e) => {
      if (previewImage || touchStartY.current === null) return;

      const diff = touchStartY.current - e.changedTouches[0].clientY;
      touchStartY.current = null;

      // Naikkan threshold ke 60px agar tidak terlalu sensitif
      if (Math.abs(diff) > 60 && !isScrolling.current) {
        isScrolling.current = true;
        handleStep(diff > 0 ? 1 : -1);

        setTimeout(() => {
          isScrolling.current = false;
        }, 420);
      }
    };

    el.addEventListener("touchstart", handleTouchStart, { passive: true });
    el.addEventListener("touchmove", handleTouchMove, { passive: false });
    el.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      el.removeEventListener("touchstart", handleTouchStart);
      el.removeEventListener("touchmove", handleTouchMove);
      el.removeEventListener("touchend", handleTouchEnd);
    };
  }, [previewImage]);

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

      {/* Modal Lightbox Preview Foto */}
      <AnimatePresence>
        {previewImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewImage(null)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full max-h-[85dvh] flex flex-col items-center"
            >
              <img
                src={previewImage.file}
                alt={previewImage.title}
                className="max-h-[75dvh] w-auto rounded-xl border border-white/15 shadow-2xl object-contain"
              />
              <div className="mt-4 flex items-center justify-between w-full max-w-lg text-xs tracking-widest uppercase">
                <div>
                  <span className="text-neutral-400 mr-2">
                    {previewImage.category}
                  </span>
                  <span className="text-white font-bold">
                    {previewImage.title}
                  </span>
                </div>
                <button
                  onClick={() => setPreviewImage(null)}
                  className="px-3 py-1 rounded-full border border-white/25 text-white hover:bg-white hover:text-black transition cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default MainMenu;
