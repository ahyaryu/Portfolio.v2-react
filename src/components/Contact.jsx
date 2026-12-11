
import SectionTitle from "./SectionTitle";

function SocialLink({ label, handle, url, icon: Icon, color }) {
    const isExternal = url.startsWith("http");

    return (
        <a
            href={url}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
            className={`group flex min-h-4.5 flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-slate-700 dark:bg-slate-800 ${color}`}
        >
            {/* Icon */}
            <div className="flex size-14 items-center justify-center rounded-xl bg-slate-100 transition duration-300 group-hover:scale-110 group-hover:bg-blue-50 dark:bg-slate-700 dark:group-hover:bg-slate-600">
                <Icon className="size-7 text-slate-600 transition group-hover:text-current dark:text-slate-300" />
            </div>

            {/* Platform Name */}
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">
                {label}
            </h3>

            {/* Username */}
            <p className="break-all text-xs text-slate-500 dark:text-slate-400">
                {handle}
            </p>
        </a>
    );
}

export default function Contact({ contacts }) {
    return (
        <section
            id="contact"
            className="rounded-xl bg-slate-200 py-20 transition-colors sm:py-28 dark:bg-[#111C2E]"
        >
            <div className="mx-auto max-w-6xl px-4 sm:px-6">

                <SectionTitle
                    eyebrow="Contact"
                    title="Let's Be in Touch"
                    subtitle="Reach me through any of these channels"
                />

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
                    {contacts.map((contact) => (
                        <SocialLink
                            key={contact.label}
                            {...contact}
                        />
                    ))}
                </div>

            </div>
        </section>
    );
}
