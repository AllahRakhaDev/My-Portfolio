// ICONS
import { FaGithub } from "react-icons/fa";
import { BsGlobe, BsYoutube } from "react-icons/bs";
// NEXT
import Image from "next/image";
import { projects } from "../data/site";

const IconLink = ({ href, label, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    title={label}
    className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-accent text-lg transition-colors duration-300"
  >
    {children}
  </a>
);

const ProjectGrid = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
      {projects.map((p) => (
        <article
          key={p.title}
          className="group rounded-xl overflow-hidden bg-white/5 border border-white/10 hover:border-accent/40 transition-colors duration-300 flex flex-col"
        >
          {/* IMAGE */}
          <div className="relative aspect-[16/10] overflow-hidden">
            <Image
              src={p.image}
              alt={`${p.title} screenshot`}
              fill
              sizes="(min-width: 1200px) 300px, (min-width: 640px) 50vw, 100vw"
              className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
          </div>
          {/* INFO */}
          <div className="flex items-center justify-between gap-3 p-4">
            <div className="min-w-0">
              <h3 className="text-sm sm:text-[15px] font-medium leading-snug">
                {p.title}
              </h3>
              <div className="text-xs text-white/50 mt-0.5">{p.stack}</div>
            </div>
            <div className="flex gap-2 shrink-0">
              {p.live && (
                <IconLink href={p.live} label="Live demo">
                  <BsGlobe />
                </IconLink>
              )}
              {p.github && (
                <IconLink href={p.github} label="Source code">
                  <FaGithub />
                </IconLink>
              )}
              {p.video && (
                <IconLink href={p.video} label="Video demo">
                  <BsYoutube />
                </IconLink>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
};

export default ProjectGrid;
