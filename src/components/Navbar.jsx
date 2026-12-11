import { useEffect, useState } from "react";

export default function Navbar({initials, links}){
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 10);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    },[]);
    return(
        <header className={`fixed inset-x-0 top-0 z-50 transition ${isScrolled ? 'bg-white/90 shadow-sm backdrop-blur' : 'bg-transparent'}`}>
            <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
                <a href="#home" className="flex items-center gap-2 font-bold">
                    <span className="grid size-9 place-items-center rounded-lg bg-brand text-sm text-white">
                        {initials}
                    </span>
                    <span className="hidden sm:inline">Portofolio</span>
                </a>
                <ul className="hidden items-center gap-8 md:flex">
                    {links.map((link) => (
                        <li key={link.id}>
                            <a href={`#${link.id}`} className="text-sm font-medium text-muted hover:text-brand">{link.label}</a>
                        </li>
                    ))}
                </ul>
                <button type="button" onClick={() => setIsOpen(!isOpen)} className="grid size-10 place-items-center rounded-lg hover:bg-slate-100 md:hidden" aria-label="Toggle menu">
                    <svg className="size-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">{isOpen ? (
                        <path strokeLinecap="round" d="M6 6l12 12M6 18L18 6"/>) : (<path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16"/>
                    )}</svg>
                </button>
            </nav>
            {isOpen && (
                <ul className="space-y-1 border-t border-slate-100 bg-white px-4 py-3 md:hidden">{links.map((link) => (
                    <li key={link.id}>
                        <a href={`#${link.id}`} onClick={() => setIsOpen(false)} className="block rounded-lg px-3 py-2 font-medium hover hover:bg-brand-soft hover:text-brand">
                            {link.label}
                        </a>
                    </li>
                ))}</ul>
            )}
        </header>
    );
}