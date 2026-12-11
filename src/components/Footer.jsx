const year = new Date().getFullYear();
export default function Footer({name}){
    return(
        <footer className="border-t border-slate-200 py-8">
            <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-sm text-muted sm:flex-row sm:px-6">
                <p>© {year} {name}. All rights reserved</p>
                <a href="#hero" className="font-medium hover:text-brand">back to top  ↑ </a>
            </div>
        </footer>
    )
}