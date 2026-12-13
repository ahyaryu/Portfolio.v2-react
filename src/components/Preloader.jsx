export default function Preloader() {
    return (
        <div
            className="preloader fixed inset-0 z-[100] flex min-h-screen items-center justify-center bg-slate-100 text-slate-900 dark:bg-[#080F1D] dark:text-white"
            role="status"
            aria-label="Loading portfolio"
        >
            <div className="flex flex-col items-center">
                <div className="preloader-logo mb-6 grid size-16 place-items-center rounded-2xl bg-blue-500 text-xl font-extrabold text-white shadow-lg shadow-blue-500/25">
                    YD
                </div>

                <p className="text-lg font-bold tracking-wide">Portfolio</p>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                    Salam hangat, Salam kenal.
                </p>

                <div className="mt-7 h-1.5 w-44 overflow-hidden rounded-full bg-slate-300 dark:bg-slate-700">
                    <span className="preloader-progress block h-full rounded-full bg-blue-500" />
                </div>

                <span className="sr-only">Hold Up...</span>
            </div>
        </div>
    );
}
