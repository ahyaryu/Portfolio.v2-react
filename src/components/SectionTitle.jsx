
export default function SectionTitle({eyebrow, title, subtitle}){
    return(
        <div className="mx-auto mb-12 max-w-6xl text-center">
            <div className="txt-sm font-semibold uppercase tracking-widest text-brand">
                <p className="text-sm font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
                    {eyebrow}
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                    {title}
                </h2>
                {subtitle && (
                    <p className="mt-4 text-slate-600 dark:text-slate-400">
                        {subtitle}
                    </p>
                )}
            </div>
        </div>
    )
}