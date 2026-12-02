// ICONS
import { FaGithub } from "react-icons/fa";
import { HiArrowUpRight } from "react-icons/hi2";
import {
  HiBolt,
  HiDevicePhoneMobile,
  HiCreditCard,
  HiShieldCheck,
  HiReceiptPercent,
  HiCodeBracket,
  HiPhoto,
  HiXMark,
  HiChevronLeft,
  HiChevronRight,
} from "react-icons/hi2";
// NEXT
import Image from "next/image";
// REACT
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { projects, sideProjects, socials } from "../data/site";

const icons = {
  bolt: HiBolt,
  phone: HiDevicePhoneMobile,
  card: HiCreditCard,
  shield: HiShieldCheck,
  receipt: HiReceiptPercent,
};

// Full-screen screenshot viewer. Esc closes, arrow keys switch images.
const Gallery = ({ project, onClose }) => {
  const [index, setIndex] = useState(0);
  const shots = project.gallery;
  const count = shots.length;
  const go = (step) => setIndex((i) => (i + step + count) % count);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setIndex((i) => (i + 1) % count);
      if (e.key === "ArrowLeft") setIndex((i) => (i - 1 + count) % count);
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [count, onClose]);

  const shot = shots[index];
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} screenshots`}
      onClick={onClose}
      className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl"
      >
        <div className="flex items-center justify-between mb-3 text-sm text-white/80">
          <span>
            {project.title} — {shot.caption}{" "}
            <span className="text-white/40">
              ({index + 1}/{count})
            </span>
          </span>
          <button
            onClick={onClose}
            aria-label="Close"
            className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-accent text-xl transition-colors"
          >
            <HiXMark />
          </button>
        </div>
        <div className="flex justify-center">
          <Image
            key={shot.src}
            src={shot.src}
            alt={`${project.title}: ${shot.caption}`}
            width={shot.width}
            height={shot.height}
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="w-auto h-auto max-w-full max-h-[72vh] rounded-xl border border-white/10 bg-primary"
          />
        </div>
        {count > 1 && (
          <div className="flex justify-center gap-3 mt-4">
            <button
              onClick={() => go(-1)}
              aria-label="Previous screenshot"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-accent text-xl transition-colors"
            >
              <HiChevronLeft />
            </button>
            <button
              onClick={() => go(1)}
              aria-label="Next screenshot"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-accent text-xl transition-colors"
            >
              <HiChevronRight />
            </button>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
};

const ProjectVisual = ({ p, onOpenGallery }) => {
  if (p.image) {
    const image = (
      <>
        <Image
          src={p.image}
          alt={`${p.title} screenshot`}
          fill
          sizes="(min-width: 1200px) 420px, (min-width: 640px) 50vw, 100vw"
          className={`object-cover ${
            p.imagePosition === "center" ? "object-center" : "object-top"
          } group-hover:scale-105 transition-transform duration-500`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/10 to-transparent" />
      </>
    );
    if (p.gallery?.length) {
      return (
        <button
          type="button"
          onClick={onOpenGallery}
          aria-label={`View ${p.title} screenshots`}
          className="relative block w-full h-36 sm:h-40 overflow-hidden text-left"
        >
          {image}
          <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-black/60 backdrop-blur px-3 py-1 text-xs text-white/90">
            <HiPhoto /> {p.gallery.length} screenshots
          </span>
        </button>
      );
    }
    return (
      <div className="relative h-36 sm:h-40 overflow-hidden">{image}</div>
    );
  }
  const Icon = icons[p.icon] || HiCodeBracket;
  return (
    <div className="relative h-36 sm:h-40 overflow-hidden bg-gradient-to-br from-[#2b1f55] via-[#1d1b3a] to-primary flex items-center justify-center">
      <div className="absolute -right-6 -top-6 w-32 h-32 rounded-full bg-accent/20 blur-2xl" />
      <div className="absolute -left-8 bottom-0 w-28 h-28 rounded-full bg-[#4a22bd]/30 blur-2xl" />
      <Icon className="relative text-5xl text-accent/90 group-hover:scale-110 transition-transform duration-500" />
    </div>
  );
};

const ProjectGrid = () => {
  const [galleryProject, setGalleryProject] = useState(null);
  return (
    <div className="flex flex-col gap-8">
      {galleryProject && (
        <Gallery project={galleryProject} onClose={() => setGalleryProject(null)} />
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        {projects.map((p) => (
          <article
            key={p.title}
            className="group rounded-xl overflow-hidden bg-white/5 border border-white/10 hover:border-accent/40 transition-colors duration-300 flex flex-col"
          >
            <ProjectVisual p={p} onOpenGallery={() => setGalleryProject(p)} />
            <div className="flex flex-col flex-1 p-4 sm:p-5 gap-3">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-[11px] uppercase tracking-widest text-accent/90 mb-1">
                    {p.category}
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold leading-snug">
                    {p.title}
                  </h3>
                  <div className="text-xs text-white/45 mt-0.5">{p.context}</div>
                </div>
                {p.live && (
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${p.title}`}
                    title="Visit live site"
                    className="shrink-0 w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-accent text-lg transition-colors duration-300"
                  >
                    <HiArrowUpRight />
                  </a>
                )}
              </div>
              <p className="text-[13px] sm:text-sm leading-relaxed">{p.summary}</p>
              <ul className="flex flex-col gap-1">
                {p.highlights.map((h) => (
                  <li
                    key={h}
                    className="text-[13px] text-white/85 pl-4 relative before:content-[''] before:absolute before:left-0 before:top-[0.55em] before:w-1.5 before:h-1.5 before:rounded-full before:bg-accent"
                  >
                    {h}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-1.5 mt-auto pt-1">
                {p.stack.map((t) => (
                  <span
                    key={t}
                    className="text-[11px] rounded-full bg-white/10 text-white/70 px-2.5 py-0.5"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* EARLIER / SIDE PROJECTS */}
      <div>
        <h3 className="text-xs uppercase tracking-widest text-white/50 mb-3 text-center xl:text-left">
          Earlier side projects
        </h3>
        <ul className="flex flex-col divide-y divide-white/10 rounded-xl border border-white/10 bg-white/[0.03]">
          {sideProjects.map((s) => (
            <li key={s.title}>
              <a
                href={s.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-white/5 transition-colors group/side"
              >
                <span className="min-w-0">
                  <span className="block text-sm text-white/85 group-hover/side:text-accent transition-colors">
                    {s.title}
                  </span>
                  <span className="block text-xs text-white/45">{s.stack}</span>
                </span>
                <FaGithub className="shrink-0 text-lg text-white/60" />
              </a>
            </li>
          ))}
          <li>
            <a
              href={socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 px-4 py-3 text-sm text-accent hover:bg-white/5 transition-colors"
            >
              More on GitHub
              <HiArrowUpRight />
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default ProjectGrid;
