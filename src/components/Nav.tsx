"use client";

import Link from "next/link";
import { useLocale } from "./LocaleProvider";

export default function Nav() {
  const { lang, toggle } = useLocale();
  const es = lang === "es";
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-5">
      <div className="glass mx-auto flex h-16 max-w-[1460px] items-center justify-between rounded-2xl px-4 md:px-6">
        <Link href="/" className="flex min-w-0 items-center gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#79a7ff]">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white text-sm font-black tracking-[-.05em] text-[#080b10]">MT</span>
          <div className="min-w-0 leading-tight">
            <p className="truncate text-sm font-extrabold tracking-[-.02em] text-white">Matías Torres</p>
            <p className="text-[10px] font-bold uppercase tracking-[.18em] text-white/35">TORR · software independiente</p>
          </div>
        </Link>
        <nav aria-label={es ? "Navegación principal" : "Main navigation"} className="flex items-center gap-1 text-sm font-semibold">
          <a href="#proyectos" className="hidden rounded-xl px-3 py-2.5 text-white/60 transition hover:bg-white/[.06] hover:text-white md:block">{es ? "Proyectos" : "Work"}</a>
          <a href="#experiencia" className="hidden rounded-xl px-3 py-2.5 text-white/60 transition hover:bg-white/[.06] hover:text-white lg:block">{es ? "Experiencia" : "Experience"}</a>
          <a href="#sobre-mi" className="hidden rounded-xl px-3 py-2.5 text-white/60 transition hover:bg-white/[.06] hover:text-white sm:block">{es ? "Sobre mí" : "About"}</a>
          <a href="#contacto" className="hidden rounded-xl px-3 py-2.5 text-white/60 transition hover:bg-white/[.06] hover:text-white lg:block">{es ? "Contacto" : "Contact"}</a>
          <button type="button" onClick={toggle} className="rounded-xl border border-white/10 bg-white/[.05] px-3.5 py-2.5 text-xs font-black text-white transition hover:bg-white hover:text-[#080b10]" aria-label={es ? "Cambiar sitio a inglés" : "Cambiar sitio a español"}>
            {es ? "EN" : "ES"}
          </button>
        </nav>
      </div>
    </header>
  );
}
