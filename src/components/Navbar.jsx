
import { useEffect, useState } from "react";
import { FiMoon, FiSun } from "react-icons/fi";

export default function Navbar({
    initials,
    links,
    theme,
    toggleTheme
}) {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };

        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
                isScrolled
                    ? "bg-white/90 shadow-sm backdrop-blur dark:bg-[#080F1D]/90"
                    : "bg-transparent"
            }`}
        >
            <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">

                {/* Logo */}
                <a href="#hero" className="flex items-center gap-2 font-bold">
                    <span className="grid size-9 place-items-center rounded-lg bg-brand text-sm text-white">
                        {initials}
                    </span>

                    <span className="hidden text-slate-900 dark:text-white sm:inline">
                        Portofolio
                    </span>
                </a>

                {/* Menu Navigasi */}
                <ul className="hidden items-center gap-8 md:flex">
                    {links.map((link) => (
                        <li key={link.id}>
                            <a
                                href={`#${link.id}`}
                                className="text-sm font-medium text-slate-600 transition hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
                            >
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* Tombol Tema */}
                <div className="flex items-center gap-3">

                    <button
                        type="button"
                        onClick={toggleTheme}
                        aria-label={
                            theme === "dark"
                                ? "Aktifkan Light Mode"
                                : "Aktifkan Dark Mode"
                        }
                        title={
                            theme === "dark"
                                ? "Light Mode"
                                : "Dark Mode"
                        }
                        className="theme-toggle grid size-10 place-items-center rounded-full border border-slate-200 bg-white/80 text-slate-700 shadow-sm transition-colors duration-300 hover:border-blue-300 hover:bg-blue-50 dark:border-slate-700 dark:bg-slate-800/80 dark:text-amber-300 dark:hover:border-blue-500 dark:hover:bg-slate-700"
                    >
                        <span
                            key={theme}
                            className={`theme-toggle-icon ${theme === "dark" ? "theme-icon-sun" : "theme-icon-moon"}`}
                        >
                            {theme === "dark" ? (
                                <FiSun size={19} aria-hidden="true" />
                            ) : (
                                <FiMoon size={19} aria-hidden="true" />
                            )}
                        </span>
                    </button>

                    {/* Mobile Menu */}
                    <button
                        type="button"
                        onClick={() => setIsOpen(!isOpen)}
                        className="grid size-10 place-items-center rounded-lg hover:bg-slate-100 dark:text-white dark:hover:bg-slate-800 md:hidden"
                        aria-label="Toggle menu"
                    >
                        <svg
                            className="size-6"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                        >
                            {isOpen ? (
                                <path
                                    strokeLinecap="round"
                                    d="M6 6l12 12M6 18L18 6"
                                />
                            ) : (
                                <path
                                    strokeLinecap="round"
                                    d="M4 7h16M4 12h16M4 17h16"
                                />
                            )}
                        </svg>
                    </button>

                </div>
            </nav>

            {/* Mobile Navigation */}
            {isOpen && (
                <ul className="space-y-1 border-t border-slate-100 bg-white px-4 py-3 dark:border-slate-700 dark:bg-slate-900 md:hidden">
                    {links.map((link) => (
                        <li key={link.id}>
                            <a
                                href={`#${link.id}`}
                                onClick={() => setIsOpen(false)}
                                className="block rounded-lg px-3 py-2 font-medium text-slate-700 hover:bg-brand-soft hover:text-brand dark:text-slate-200 dark:hover:bg-slate-800"
                            >
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>
            )}
        </header>
    );
}
