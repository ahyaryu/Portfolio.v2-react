
import SectionTitle from "./SectionTitle";

function SkillGroup({ title, description, items }) {
    return (
        <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-colors dark:border-slate-700 dark:bg-[#1E293B]">

            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {title}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {description}
            </p>

            <hr className="my-5 border-slate-200 dark:border-slate-700" />

            <ul className="flex flex-wrap gap-2">
                {items.map((item) => (
                    <li
                        key={item}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:border-blue-500 hover:text-blue-600 dark:border-slate-600 dark:bg-[#111C2E] dark:text-slate-300 dark:hover:border-blue-500 dark:hover:text-blue-400"
                    >
                        {item}
                    </li>
                ))}
            </ul>

        </div>
    );
}

export default function Skills({ skills }) {
    return (
        <section id="skills" className="py-20 transition-colors sm:py-28">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
                <SectionTitle
                    eyebrow="Skills"
                    title="What things that push me"
                />

                <div className="grid gap-6 md:grid-cols-3">
                    {skills.map((group) => (
                        <SkillGroup key={group.title} {...group} />
                    ))}
                </div>
            </div>
        </section>
    );
}
