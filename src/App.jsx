import Navbar from "./components/navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import {profile, navLinks, skills, contacts, projects} from "./data/portfolio";

export default function App(){
  return(
    <>
      <Navbar initials={profile.initials} links={navLinks} />
      <main className="mx-auto max-w-7xl px-4 pt-30">
        <Hero profile={profile}/>
        <About profile={profile}/>
        <Skills skills={skills}/>
        <Projects projects={projects}/>
        <Contact contacts={contacts}/>
      </main>
      <Footer name={profile.name}/>
    </>
  );
}