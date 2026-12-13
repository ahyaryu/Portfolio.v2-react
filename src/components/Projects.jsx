import { useCallback, useEffect, useRef, useState } from 'react';
import SectionTitle from './SectionTitle';
import ProjectCard from './ProjectCard';

export default function Projects({ projects }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const trackRef = useRef(null);

  const categories = ['All', ...new Set(projects.map((project) => project.category))];
  const visibleProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  const isInfinite = visibleProjects.length > 3;
  const loopedProjects = isInfinite
    ? [...visibleProjects, ...visibleProjects, ...visibleProjects]
    : visibleProjects;

  const getStepSize = useCallback(() => {
    const el = trackRef.current;
    const firstCard = el?.firstElementChild;
    if (!firstCard) return 360;

    const cardWidth = firstCard.getBoundingClientRect().width;
    const gap = 24; // sesuai gap-6
    return cardWidth + gap;
  }, []);

  const alignToCenterSet = useCallback(() => {
    const el = trackRef.current;
    if (!el || !isInfinite) return;

    const stepSize = getStepSize();
    const oneSetWidth = visibleProjects.length * stepSize;
    el.scrollTo({ left: oneSetWidth, behavior: 'instant' });
  }, [getStepSize, isInfinite, visibleProjects.length]);

  useEffect(() => {
    alignToCenterSet();
    window.addEventListener('resize', alignToCenterSet);
    return () => window.removeEventListener('resize', alignToCenterSet);
  }, [activeCategory, alignToCenterSet]);

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el || !isInfinite) return;

    const stepSize = getStepSize();
    const oneSetWidth = visibleProjects.length * stepSize;

    if (el.scrollLeft <= stepSize * 0.5) {
      el.scrollTo({ left: el.scrollLeft + oneSetWidth, behavior: 'instant' });
    } else if (el.scrollLeft >= oneSetWidth * 2 - stepSize * 0.5) {
      el.scrollTo({ left: el.scrollLeft - oneSetWidth, behavior: 'instant' });
    }
  };

  const handleStep = (direction) => {
    const el = trackRef.current;
    if (!el) return;

    const stepSize = getStepSize();
    const currentIndex = Math.round(el.scrollLeft / stepSize);
    const nextIndex = direction === 'next' ? currentIndex + 1 : currentIndex - 1;

    el.scrollTo({
      left: nextIndex * stepSize,
      behavior: 'smooth',
    });
  };

  return (
    <section id="projects" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionTitle eyebrow="Projects" title="Selected work" />

        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                activeCategory === category
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-900/20'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-[#1E293B] dark:text-slate-300 dark:hover:bg-[#334155]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="relative">
          {isInfinite && (
            <button
              type="button"
              onClick={() => handleStep('prev')}
              aria-label="Previous projects"
              className="absolute top-1/2 -left-3 z-10 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-slate-200 bg-white/95 text-slate-800 shadow-md transition hover:bg-blue-600 hover:text-white dark:border-slate-700 dark:bg-[#1E293B]/95 dark:text-slate-100 dark:hover:bg-blue-600"
            >
              ←
            </button>
          )}

          <div
            ref={trackRef}
            onScroll={handleScroll}
            className="flex snap-x snap-mandatory gap-6 overflow-x-auto py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {loopedProjects.map((project, index) => (
              <div
                key={`${project.id ?? project.title}-${index}`}
                className="flex w-full shrink-0 snap-start sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] [&>article]:w-full"
              >
                <ProjectCard project={project} />
              </div>
            ))}
          </div>

          {isInfinite && (
            <button
              type="button"
              onClick={() => handleStep('next')}
              aria-label="Next projects"
              className="absolute top-1/2 -right-3 z-10 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-slate-200 bg-white/95 text-slate-800 shadow-md transition hover:bg-blue-600 hover:text-white dark:border-slate-700 dark:bg-[#1E293B]/95 dark:text-slate-100 dark:hover:bg-blue-600"
            >
              →
            </button>
          )}
        </div>
      </div>
    </section>
  );
}