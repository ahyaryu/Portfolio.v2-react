
import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Preloader from "./components/Preloader";

import {
    profile,
    navLinks,
    skills,
    contacts,
    projects
} from "./data/portfolio";

export default function App() {

    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadingTimer = window.setTimeout(() => {
            setIsLoading(false);
        }, 1100);

        return () => window.clearTimeout(loadingTimer);
    }, []);

    const [theme, setTheme] = useState(() => {
        const savedTheme = localStorage.getItem("theme");

        if (savedTheme) return savedTheme;

        return window.matchMedia(
            "(prefers-color-scheme: dark)"
        ).matches ? "dark" : "light";
    });

    useEffect(() => {
        document.documentElement.classList.toggle(
            "dark",
            theme === "dark"
        );

        localStorage.setItem("theme", theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme((prev) =>
            prev === "dark" ? "light" : "dark"
        );
    };

    return (
        <>
            {isLoading && <Preloader />}
            <div className={isLoading ? "invisible" : "visible"}>
            <Navbar initials={profile.initials} links={navLinks} theme={theme} toggleTheme={toggleTheme}/>
            <main className="mx-auto max-w-7xl bg-slate-100 px-4 pt-30 transition-colors duration-300 dark:bg-[#080F1D]">
                <Hero profile={profile} theme={theme} />
                <About profile={profile} />
                <Skills skills={skills} />
                <Projects projects={projects} />
                <Contact contacts={contacts} />
            </main>

            <Footer name={profile.name} />
            </div>
        </>
    );
}
