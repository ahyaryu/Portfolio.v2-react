import SectionTitle from './SectionTitle';

function StatCard({ value, label }) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm transition-colors sm:p-5 dark:border-slate-700 dark:bg-[#1E293B]">
            <p className="text-2xl font-extrabold text-blue-600 dark:text-blue-400 sm:text-3xl">
                {value}
            </p>
            <p className="mt-1 text-xs text-muted sm:text-sm">{label}</p>
        </div>
    );
}

function FocusItem({ number, title, description }) {
    return (
        <li className="flex gap-4">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-blue-100 text-sm font-bold text-blue-700 dark:bg-brand-soft dark:text-blue-300">
                {String(number).padStart(2, '0')}
            </span>
            <div>
                <h4 className="font-semibold">{title}</h4>
                <p className="mt-1 text-sm leading-relaxed text-muted">{description}</p>
            </div>
        </li>
    );
}

export default function About({ profile }) {
    return (
        <section
            id="about"
            className="rounded-xl bg-linear-to-b from-slate-200 to-slate-100 pt-8 pb-20 transition-colors duration-300 sm:pt-12 sm:pb-28 dark:from-[#111C2E] dark:to-[#080F1D]"
        >
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
                <SectionTitle eyebrow="About Me" title="A short line about me" />

                <div className="grid gap-8 md:grid-cols-2 md:gap-12 md:items-start">

                    {/* LEFT: About Paragraph */}
                    <div className="space-y-4 text-justify text-base leading-relaxed text-mauve-600 dark:text-mauve-200 lg:text-lg">
                        {profile.about.map((paragraph, index) => (
                            <p key={index}>{paragraph}</p>
                        ))}
                    </div>

                    {/* RIGHT: Other Information */}
                    <div className="space-y-6">

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-3 sm:gap-4">
                            {profile.stats.map((stat) => (
                                <StatCard
                                    key={stat.label}
                                    value={stat.value}
                                    label={stat.label}
                                />
                            ))}
                        </div>

                        {/* Focus Area */}
                        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-colors sm:p-6 dark:border-slate-700 dark:bg-[#1E293B]">
                            <h3 className="text-lg font-bold">What Should I Do</h3>
                            <ul className="mt-5 space-y-5">
                                {profile.focusArea.map((area, index) => (
                                    <FocusItem
                                        key={area.title}
                                        number={index + 1}
                                        title={area.title}
                                        description={area.description}
                                    />
                                ))}
                            </ul>
                        </div>

                    </div>
                </div>

                {/* BOTTOM CENTER: Domains */}
                <div className="mt-8 flex justify-center md:mt-12">
                    <div className="w-full max-w-5xl rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-colors sm:p-6 dark:border-slate-700 dark:bg-[#1E293B]">
                        <h3 className="text-center text-lg font-bold">Domains</h3>
                        <ul className="mt-4 flex flex-wrap justify-center gap-2">
                            {profile.domains.map((domain) => (
                                <li
                                    key={domain}
                                    className="rounded-full bg-blue-100 px-3 py-1.5 text-sm text-center font-medium text-blue-700 dark:bg-brand-soft dark:text-blue-300"
                                >
                                    {domain}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

            </div>
        </section>
    );
}