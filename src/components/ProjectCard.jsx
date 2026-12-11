
import LikeButton from "./LikeButton";

export default function ProjectCard({ project }) {
    const hasLink = project.link !== "#";

    return (
        <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-slate-700 dark:bg-[#1E293B]">

            <div className="aspect-video overflow-hidden">
                {project.image ? (
                    <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        className="size-full object-cover transition duration-500 group-hover:scale-150"
                    />
                ) : (
                    <div className={`grid size-full place-items-center bg-linear-to-br ${project.color}`}>
                        <span className="text-5xl font-extrabold text-white/90">
                            {project.title.charAt(0)}
                        </span>
                    </div>
                )}
            </div>

            <div className="flex flex-1 flex-col p-6">

                <p className="text-xs font-semibold uppercase tracking-wide text-brand">
                    {project.category}
                </p>

                <h3 className="mt-2 text-lg font-bold text-slate-900 dark:text-slate-100">
                    {project.title}
                </h3>

                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {project.description}
                </p>

                <ul className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                        <li
                            key={tag}
                            className="rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600 dark:bg-[#334155] dark:text-slate-200"
                        >
                            {tag}
                        </li>
                    ))}
                </ul>

                <div className="mt-5 flex items-center justify-between">
                    <a
                        href={project.link}
                        target={hasLink ? "_blank" : undefined}
                        rel={hasLink ? "noreferrer" : undefined}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-brand"
                    >
                        view detail
                        <span className="transition-transform group-hover:translate-x-1">
                            →
                        </span>
                    </a>

                    <LikeButton storageKey={`project-like-${project.id ?? project.title}`} />
                </div>

            </div>
        </article>
    );
}
