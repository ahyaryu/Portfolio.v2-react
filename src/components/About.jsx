
import SectionTitle from './SectionTitle';

function StatCard({ value, label }) {
    return (
        <div className="rounded-2xl border border-slate-100 bg-white shadow-sm text-center p-4 sm:p-5">
            <p className="text-2xl font-extrabold text-blue-500 sm:text-3xl">{value}</p>
            <p className="mt-1 text-xs text-muted sm:text-sm">{label}</p>
        </div>
    );
}

function FocusItem({ number, title, description }) {
    return (
        <li className="flex gap-4">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-sm font-bold text-brand">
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
            className="bg-linear-to-b from-white to-slate-100 rounded-xl pt-8 pb-20 sm:pt-12 sm:pb-28"
        >
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
                <SectionTitle eyebrow="About Me" title="A short line about me" />

                <div className="grid gap-8 md:grid-cols-2 md:gap-12 md:items-start">

                    {/* LEFT: About Paragraph */}
                    <div className="space-y-4 text-justify text-base leading-relaxed text-muted lg:text-lg">
                        {profile.about.map((paragraph, index) => (
                            <p key={index}>{paragraph}</p>
                        ))}
                    </div>

                    {/* RIGHT: Other Information */}
                    <div className="space-y-6">

                        {/* Stats */}
                        <div className=" grid grid-cols-3 gap-3 sm:gap-4">
                            {profile.stats.map((stat) => (
                                <StatCard
                                    key={stat.label}
                                    value={stat.value}
                                    label={stat.label}
                                />
                            ))}
                        </div>

                        {/* Focus Area */}
                        <div className="rounded-2xl border border-slate-100 bg-white p-5 sm:p-6 shadow-sm">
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

                        {/* Domains */}
                        <div className="rounded-2xl border border-slate-100 bg-white p-5 sm:p-6 shadow-sm">
                            <h3 className="text-lg font-bold">Domains</h3>
                            <ul className="mt-4 flex flex-wrap gap-2">
                                {profile.domains.map((domain) => (
                                    <li
                                        key={domain}
                                        className="rounded-full bg-brand-soft px-3 py-1.5 text-sm font-medium text-brand"
                                    >
                                        {domain}
                                    </li>
                                ))}
                            </ul>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
