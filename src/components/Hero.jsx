export default function Hero({profile}){
    return(
        <section id="hero" className="relative overflow-hidden pt-32 pb-12 sm:pt-40 sm:pb-16">
            <div className="rounded-3xl absolute inset-x-0 top-0 -z-10 h-120 bg-linear-to-b from-gray-100 to-white"/>
            <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 md:grid-cols-[1.4fr_1fr]">
                <div>
                    <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                    Halo, my name is <span className="text-brand">{profile.name}</span>
                    </h1>
                    <p className="mt-3 text-xl font-semibold text-slate-700">{profile.role}</p>
                    <p className="mt-5 max-w-xl text-justify text-lg leading-relaxed text-muted">{profile.tagline}</p>

                    <div className="mt-8 flex flex-wrap gap-3">
                        <a href="#projects" className="rounded-lg bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-dark">View Projects</a>
                        <a href={profile.cvUrl} target="_blank" rel="noreferrer" className="rounded-lg border border-slate-200 bg-white px-6 py-3 font-semibold hover:border-brand hover:text-brand">Download CV</a>
                    </div>
                </div>
                <div className="relative mx-auto w-full max-w-xs">
                    <div className="absolute -inset-4 -z-10 rotate-6 rounded-3xl bg-brand/10"/>
                    {profile.photo ? (<img src={profile.photo} alt={`Photo of ${profile.name}`} className="aspect-square w-full rounded-3xl object-cover shadow-xl"/>) : (<div className="grid aspect-square place-items-center rounded-3xl bg-linear-to-br from-brand to-cyan-400 text-7xl font-extrabold text-white shadow-xl">{profile.initials}</div>)}
                </div>
            </div>
        </section>
    );
}