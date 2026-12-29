"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Heart, ShieldCheck, Sparkles, Users, WalletCards } from "lucide-react";
import { LanguageToggle } from "@/components/language-toggle";
import { useLanguage } from "@/lib/language-context";

const programs = [
  { icon: Heart, title: "Emergency aid", copy: "Fast, dignified support for families navigating an unexpected crisis." },
  { icon: Sparkles, title: "Youth scholarships", copy: "Education and skills funding that helps young people build durable futures." },
  { icon: ShieldCheck, title: "Family resilience", copy: "Structured grants and micro-loans designed around real household needs." },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="aid-page">
      <header className="aid-header">
        <div className="aid-utility">
          <div className="aid-utility-inner">
            <Link href="/login">Login</Link>
            <span className="aid-language"><span>EN</span><b>⌄</b></span>
          </div>
        </div>
        <div className="aid-nav">
          <Link href="/" className="aid-logo" aria-label="AID Foundation home">
            <img src="https://aid-foundation.com/wp-content/uploads/2023/08/logo.svg" alt="AID Foundation" />
          </Link>
          <nav className="aid-desktop-nav" aria-label="Main navigation">
            <Link href="#about">About Us</Link>
            <Link href="#events">Event calendar</Link>
            <Link href="#offer">Offer</Link>
            <Link href="/register">Membership</Link>
            <Link href="#prize">Research prize</Link>
            <Link href="#contact">Contact</Link>
            <Link href="#knowledge">Knowledge Hub</Link>
          </nav>
          <button className={`aid-menu-button ${menuOpen ? "is-open" : ""}`} onClick={() => setMenuOpen((open) => !open)} aria-label="Toggle menu" aria-expanded={menuOpen}>
            <span /><span /><span />
          </button>
        </div>
        {menuOpen && (
          <nav className="aid-mobile-nav" aria-label="Mobile navigation">
            <Link href="#about" onClick={() => setMenuOpen(false)}>About Us</Link>
            <Link href="#events" onClick={() => setMenuOpen(false)}>Event calendar</Link>
            <Link href="#offer" onClick={() => setMenuOpen(false)}>Offer</Link>
            <Link href="/register" onClick={() => setMenuOpen(false)}>Membership</Link>
            <Link href="#prize" onClick={() => setMenuOpen(false)}>Research prize</Link>
            <Link href="#contact" onClick={() => setMenuOpen(false)}>Contact</Link>
            <Link href="#knowledge" onClick={() => setMenuOpen(false)}>Knowledge Hub</Link>
          </nav>
        )}
      </header>

      <section className="aid-hero">
        <div className="aid-hero-copy">
          <p>Alliance for Implant Dentistry</p>
          <h1>Discover a world of knowledge and experience in our community.</h1>
        </div>
        <div className="aid-hero-media">
          <video autoPlay muted loop playsInline poster="https://aid-foundation.com/wp-content/uploads/2023/08/home-vorteile-1-1024x779.webp">
            <source src="https://aid-foundation.com/wp-content/uploads/2023/08/AIDmyGenerationSymposium-Short.mp4" type="video/mp4" />
          </video>
          <div className="aid-media-cards">
            <div className="aid-media-card">
              <img src="https://aid-foundation.com/wp-content/uploads/2023/08/home-vorteile-1-1024x779.webp" alt="AID community event" />
            </div>
            <div className="aid-media-card">
              <img src="https://aid-foundation.com/wp-content/uploads/2023/08/home-vorteile-2-1024x779.webp" alt="AID mentoring session" />
            </div>
          </div>
        </div>
      </section>

      <section className="aid-intro" id="knowledge">
        <div className="aid-intro-inner">
          <div className="aid-intro-quote">
            <blockquote>&quot;An enrichment by and for professionals&quot;.</blockquote>
          </div>
          <div className="aid-intro-copy">
            <p>The AID is a vibrant community of oral implantology professionals who share their valuable knowledge and rich experience with colleagues. The aim is to promote the transfer of knowledge between generations and to support the experts of tomorrow. To achieve this goal, AID offers coaching and mentoring as well as attractive training events.</p>
          </div>
        </div>
      </section>

      <section className="aid-values" id="offer">
        <article>
          <h2>Diversity</h2>
          <p>From symposia to small and large study clubs, we offer the right setting for everyone.</p>
        </article>
        <article>
          <h2>Progress</h2>
          <p>Interaction between experienced mentors and dentists and dental technicians early in their careers fosters continuous learning and new perspectives.</p>
        </article>
      </section>

      <section className="aid-events" id="events">
        <div className="aid-events-intro">
          <blockquote>&quot;Important experience and a valuable network&quot;</blockquote>
        </div>
        <div className="aid-events-grid">
          <article>
            <h2>Exciting events</h2>
            <p>Our events not only offer a wealth of knowledge, but also plenty of space for inspiring discussions among colleagues.</p>
          </article>
          <article>
            <h2>Mentoring Groups</h2>
            <p>In our mentoring groups, experienced clinicians come together with a small group of participants to discuss clinical cases they have brought with them.</p>
          </article>
        </div>
      </section>

      <section className="aid-membership">
        <div>
          <h2>&quot;Are you in?&quot;</h2>
          <p>Shape the future of oral implantology with us now.</p>
        </div>
        <Link href="/register">Become a member now</Link>
      </section>

      <section className="aid-about" id="about">
        <div className="aid-about-copy">
          <h2>About the AID Foundation</h2>
          <p>AID stands for &quot;Alliance for Implant Dentistry&quot;. We are a foundation in which professionals in oral implant dentistry come together and share their knowledge across generations. Our primary goal is to share knowledge to younger colleagues.</p>
          <div className="aid-president">
            <img src="https://aid-foundation.com/wp-content/uploads/2026/10/Ramel_Signatur-1.png" alt="Christian Ramel signature" />
            <div><strong>Christian Ramel</strong><span>President</span></div>
          </div>
          <Link href="/register">Become a member now</Link>
        </div>
        <div className="aid-about-image">
          <img src="https://aid-foundation.com/wp-content/uploads/2025/06/Ramel2.jpg" alt="Christian Ramel" />
        </div>
      </section>

      <section className="aid-stats">
        <article><h2>More than 25 experts</h2><p>The knowledge acquired in the course of a professional life must not be lost. Our highly esteemed experts therefore help to pass on this invaluable asset to the younger generation.</p></article>
        <article><h2>Up to 20 events per year</h2><p>Conveying knowledge in innovative and exciting formats: At events such as mentoring sessions, symposia, or the my Generation Academy, you will learn from experienced professionals and engage in discussions with colleagues on an equal footing.</p></article>
        <article><h2>6 Jahre</h2><p>AID was founded on August 18, 2020, and looks back with pride on the past few years, which have been marked by exciting events, a growing community, and successful knowledge transfer.</p></article>
        <article><h2>More than 150 members</h2><p>More than 150 members already benefit from our extensive knowledge transfer, which takes place in the form of exciting coaching and mentoring programs.</p></article>
      </section>

      <section className="aid-practical" id="prize">
        <article className="aid-information">
          <h2>Useful information.</h2>
          <h3>Information and declaration of consent for implantology</h3>
          <a href="#" onClick={(event) => event.preventDefault()}><span>DOWNLOAD PDF</span><b>↓</b></a>
        </article>
        <article className="aid-newsletter">
          <h2>Newsletter registration</h2>
          <form onSubmit={(event) => event.preventDefault()}>
            <label>Salutation<select defaultValue=""><option value="" disabled>Please select</option><option>Mr.</option><option>Ms.</option><option>Not specified</option></select></label>
            <div className="aid-form-row"><label>First name<input /></label><label>Last name<input /></label></div>
            <label>Email<input type="email" /></label>
            <label>Country<select defaultValue=""><option value="" disabled>Please select</option><option>Switzerland</option><option>Germany</option><option>Austria</option></select></label>
            <button type="submit">Register</button>
          </form>
        </article>
      </section>

      <section className="aid-social" id="events-social">
        <h2>From the AID world</h2>
        <div className="aid-social-grid">
          {[1,2,3,4].map((item) => (
            <article key={item}>
              <div className="aid-social-thumb"><span>AID</span></div>
              <p>{item === 1 ? "Update from the AID community" : item === 2 ? "Academy highlights" : item === 3 ? "Mentoring programme" : "Symposium 2026"}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="aid-votes">
        <h2>Member votes</h2>
        <p>There are currently no member votes.</p>
      </section>

      <footer className="aid-footer" id="contact">
        <div className="aid-footer-grid">
          <div><h3>Contact</h3><p><strong>Alliance for Implant Dentistry (AID)</strong><br />Neckarsulmstrasse 28<br />2540 Grenchen</p><p>+41 32 644 32 80<br />info@aid-foundation.com</p></div>
          <div><h3>Quick links</h3><Link href="#about">Foundation</Link><Link href="#events">Events</Link><Link href="/register">Membership</Link><Link href="#knowledge">Knowledge Hub</Link></div>
          <div><h3>More</h3><Link href="#">Privacy policy</Link><Link href="#">Imprint</Link><Link href="#">Data protection</Link></div>
          <div className="aid-footer-mark"><img src="https://aid-foundation.com/wp-content/uploads/2023/08/logo.svg" alt="AID Foundation" /></div>
        </div>
      </footer>
    </main>
  );
}

function LegacyHome() {
  const { t } = useLanguage();
  const [counts, setCounts] = useState({ families: 0, funds: 0, programs: 0 });

  useEffect(() => {
    const startedAt = performance.now();
    const duration = 1500;
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - startedAt) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCounts({ families: Math.round(2480 * eased), funds: Number((1.8 * eased).toFixed(1)), programs: Math.round(14 * eased) });
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);
  return (
    <main className="min-h-dvh bg-[#fbfbf8] text-[#171717]">
      <header className="absolute inset-x-0 top-0 z-20 border-b border-white/15 bg-[#171717]/90 text-white backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:px-10">
          <Link href="/" className="flex items-center gap-3 text-sm font-black tracking-[0.2em]">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#f6e900] text-[#171717]">L</span>
            LAFONDATION
          </Link>
          <nav className="hidden items-center gap-8 text-xs font-medium text-white/65 md:flex">
            <a href="#mission" className="hover:text-white">{t("missionSection")}</a>
            <a href="#programs" className="hover:text-white">{t("programsSection")}</a>
            <a href="#impact" className="hover:text-white">{t("impactSection")}</a>
            <Link href="/login" className="hover:text-white">{t("login")}</Link>
            <LanguageToggle />
            <Link href="/register" className="rounded-full bg-[#f6e900] px-5 py-2.5 font-bold text-[#171717] transition hover:bg-white">{t("register")}</Link>
          </nav>
          <div className="flex items-center gap-2 md:hidden"><LanguageToggle /><Link href="/register" className="rounded-full bg-[#f6e900] px-4 py-2 text-xs font-bold text-[#171717]">{t("register")}</Link></div>
        </div>
      </header>

      <section className="relative isolate min-h-[680px] overflow-visible bg-[#161616] pt-16 text-white">
        <motion.div initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 1.4, ease: "easeOut" }} className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=2200&q=85')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/10" />
        <div className="relative mx-auto flex min-h-[620px] w-full max-w-7xl items-center px-5 py-24 lg:px-10">
          <div className="max-w-2xl">
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.3em] text-[#f6e900]">{t("heroEyebrow")}</p>
            <h1 className="max-w-xl text-5xl font-black uppercase leading-[0.95] tracking-tight sm:text-7xl">{t("heroTitle")}</h1>
            <p className="mt-7 max-w-lg text-base leading-7 text-white/80 sm:text-lg">{t("heroDesc")}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/register" className="inline-flex items-center gap-2 rounded-full bg-[#f6e900] px-6 py-3.5 text-sm font-black text-[#171717] transition hover:-translate-y-0.5 hover:bg-white">{t("startRegistration")} <ArrowRight size={17} /></Link>
              <a href="#mission" className="rounded-full border border-white/40 px-6 py-3.5 text-sm font-bold transition hover:border-white hover:bg-white/10">{t("discoverLabel")}</a>
            </div>
          </div>
        </div>
        <div className="relative z-10 mx-auto -mt-14 grid w-[calc(100%-2.5rem)] max-w-6xl grid-cols-1 overflow-hidden rounded-2xl bg-[#f6e900] text-[#171717] shadow-2xl sm:grid-cols-3">
          {programs.map(({ icon: Icon, title, copy }) => <motion.div whileHover={{ y: -5 }} transition={{ type: "spring", stiffness: 260 }} key={title} className="group flex items-start gap-4 border-b border-[#171717]/10 p-5 last:border-0 sm:border-b-0 sm:border-r sm:last:border-0"><Icon size={27} strokeWidth={1.8} className="transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-110" /><div><p className="text-sm font-black uppercase">{title}</p><p className="mt-1 text-xs leading-5 text-[#171717]/65">{copy}</p></div></motion.div>)}
        </div>
      </section>

      <section id="impact" className="mx-auto max-w-6xl px-5 pb-20 pt-32 lg:px-10">
        <div className="text-center"><p className="text-xs font-black uppercase tracking-[0.25em] text-[#9c9200]">{t("impactSection")}</p><h2 className="mt-3 text-3xl font-black uppercase sm:text-4xl">{t("impactTitle")}</h2></div>
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {[[`${counts.families.toLocaleString()}+`, 'families supported'], [`€${counts.funds.toFixed(1)}M`, 'aid allocated'], [`${counts.programs}`, 'community programs']].map(([value, label], index) => <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ delay: index * 0.1 }} whileHover={{ y: -7, scale: 1.02 }} key={label} className="group rounded-2xl border border-black/10 bg-white p-7 text-center shadow-sm transition-shadow hover:border-[#f6e900] hover:shadow-xl"><p className="text-4xl font-black tracking-tight transition-colors group-hover:text-[#9c9200]">{value}</p><p className="mt-2 text-sm font-semibold uppercase tracking-wider text-black/50">{label}</p></motion.div>)}
        </div>
        <div className="mt-8 rounded-2xl bg-[#f1f0eb] p-5 sm:p-7"><div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider"><span>2025 community fund</span><span>78% allocated</span></div><div className="mt-4 h-4 overflow-hidden rounded-full bg-white"><div className="h-full w-[78%] rounded-full bg-[#f6e900]" /></div><div className="mt-3 flex justify-between text-xs text-black/50"><span>€0 raised</span><span>Goal: €2,300,000</span></div></div>
      </section>

      <section id="mission" className="border-y border-black/10 bg-white px-5 py-20 lg:px-10"><div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center"><div><p className="text-xs font-black uppercase tracking-[0.25em] text-[#9c9200]">{t("builtForDignity")}</p><h2 className="mt-3 text-4xl font-black uppercase leading-tight sm:text-5xl">{t("howCanYouHelp")}</h2><p className="mt-6 max-w-lg leading-7 text-black/60">Give time, open a door, or apply for support. Our programs are built to turn a single moment of help into a lasting change for people and communities.</p><div className="mt-8 flex flex-wrap gap-3"><Link href="/register" className="rounded-full bg-[#171717] px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-[#f6e900] hover:text-[#171717]">{t("joinFoundation")}</Link><Link href="/login" className="rounded-full border border-black/15 px-6 py-3 text-sm font-bold transition hover:-translate-y-1 hover:border-black">{t("login")}</Link></div></div><div id="programs" className="grid gap-4 sm:grid-cols-2">{programs.map(({ icon: Icon, title, copy }) => <motion.article whileHover={{ y: -7, rotate: 0.5 }} transition={{ type: "spring", stiffness: 240 }} key={title} className="group rounded-2xl bg-[#f6e900] p-6 shadow-sm transition-shadow hover:shadow-xl"><Icon size={30} className="transition-transform duration-300 group-hover:scale-110" /><h3 className="mt-8 text-lg font-black uppercase">{title}</h3><p className="mt-2 text-sm leading-6 text-black/65">{copy}</p></motion.article>)}<article className="rounded-2xl bg-[#171717] p-6 text-white transition hover:-translate-y-1 hover:shadow-xl sm:col-span-2"><div className="flex items-center gap-3"><Users size={29} className="text-[#f6e900]" /><h3 className="text-lg font-black uppercase">A review process you can understand</h3></div><p className="mt-3 max-w-xl text-sm leading-6 text-white/65">Your application moves through consent, profile review, AAA eligibility scoring, and a clear decision from our team. Track each step from your dashboard.</p></article></div></div></section>

      <footer className="bg-[#171717] px-5 py-10 text-white lg:px-10"><div className="mx-auto flex max-w-6xl flex-col gap-5 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between"><p><span className="font-black tracking-[0.2em] text-white">LAFONDATION</span> · Aid, opportunity, community.</p><div className="flex items-center gap-5"><Link href="/register" className="hover:text-white">{t("register")}</Link><Link href="/login" className="hover:text-white">{t("login")}</Link><span className="inline-flex items-center gap-2"><WalletCards size={15} /> Secure profile review</span></div></div></footer>
    </main>
  );
}
