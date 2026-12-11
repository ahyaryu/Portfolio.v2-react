
const year = new Date().getFullYear();

export default function Footer({ name }) {
    return (
        <footer className="border-t border-slate-300 bg-slate-100 py-8 transition-colors dark:border-slate-800 dark:bg-[#080F1D]">

            <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-sm text-slate-600 sm:flex-row sm:px-6 dark:text-slate-400">

                <p>
                    © {year} {name}. All rights reserved
                </p>

                <a
                    href="#hero"
                    className="font-medium text-blue-600 transition hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300"
                >
                    Back to top ↑
                </a>

            </div>
        </footer>
    );
}
