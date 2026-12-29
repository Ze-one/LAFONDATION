"use client";

import Link from "next/link";
import { useState } from "react";
import { Heart, ShieldCheck, Sparkles, Users } from "lucide-react";

const programs = [
  {
    icon: Heart,
    title: "Education and skills",
    copy: "Support for tuition, vocational training, professional certificates, books and equipment. For students and working adults who need a qualification or a trade to move forward.",
  },
  {
    icon: Sparkles,
    title: "Enterprise",
    copy: "Start-up and expansion funding for small businesses, farming and other income-generating activities, with basic training in budgeting, record keeping and marketing.",
  },
  {
    icon: ShieldCheck,
    title: "Community projects",
    copy: "Funding for individuals leading initiatives in health, clean water, education, the environment or local livelihoods.",
  },
  {
    icon: Users,
    title: "Innovation and creativity",
    copy: "Support for inventors, developers, artists and makers who need resources to test an idea or bring a work to life.",
  },
];

const values = [
  {
    title: "Dignity",
    text: "Every applicant is treated with respect, whether or not we can fund them.",
  },
  {
    title: "Fairness",
    text: "Applications are judged on published criteria, never on connections or favours.",
  },
  {
    title: "Transparency",
    text: "We explain how decisions are made and how money is spent.",
  },
  {
    title: "Accountability",
    text: "We keep our commitments and ask those we support to keep theirs.",
  },
  {
    title: "Impact",
    text: "We look for progress that lasts and reaches beyond one person.",
  },
];

const steps = [
  {
    title: "Submit your application",
    text: "Tell us about yourself, your goal, your budget and the change you expect.",
  },
  {
    title: "Initial review",
    text: "We check that your application is complete and eligible.",
  },
  {
    title: "Conversation",
    text: "Shortlisted applicants are invited to discuss their plans and may be asked for supporting documents.",
  },
  {
    title: "Decision",
    text: "A selection committee assesses purpose, feasibility, need and impact. We aim to reply within 4 weeks.",
  },
  {
    title: "Agreement",
    text: "Successful applicants receive written terms stating the amount, type of funding and responsibilities.",
  },
  {
    title: "Funding and follow-up",
    text: "Funds are released in stages, and we stay in touch as your work grows.",
  },
];

const faqs = [
  {
    question: "Is the funding a gift or a loan?",
    answer: "The funding we provide is a grant. It is not a loan and does not require repayment.",
  },
  {
    question: "How much can I request?",
    answer: "Between $100 and $25,000, depending on the programme.",
  },
  {
    question: "Can I apply if I have no business experience?",
    answer: "Yes. We look for commitment and a realistic plan, and can point you to training.",
  },
  {
    question: "What happens if I am not selected?",
    answer: "We will let you know. You may apply again after 6 months.",
  },
  {
    question: "How is my information used?",
    answer: "Only to assess and manage your application, as set out in our privacy policy.",
  },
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
          <Link href="/" className="aid-logo" aria-label="LAFONDATION home">
            <img src="https://aid-foundation.com/wp-content/uploads/2023/08/logo.svg" alt="LAFONDATION" />
          </Link>
          <nav className="aid-desktop-nav" aria-label="Main navigation">
            <Link href="#about">About Us</Link>
            <Link href="#programmes">Our Programmes</Link>
            <Link href="#who-can-apply">Who Can Apply</Link>
            <Link href="#how-to-apply">How to Apply</Link>
            <Link href="#get-involved">Get Involved</Link>
            <Link href="#faq">FAQ</Link>
            <Link href="#contact">Contact</Link>
          </nav>
          <button className={`aid-menu-button ${menuOpen ? "is-open" : ""}`} onClick={() => setMenuOpen((open) => !open)} aria-label="Toggle menu" aria-expanded={menuOpen}>
            <span /><span /><span />
          </button>
        </div>
        {menuOpen && (
          <nav className="aid-mobile-nav" aria-label="Mobile navigation">
            <Link href="#about" onClick={() => setMenuOpen(false)}>About Us</Link>
            <Link href="#programmes" onClick={() => setMenuOpen(false)}>Our Programmes</Link>
            <Link href="#who-can-apply" onClick={() => setMenuOpen(false)}>Who Can Apply</Link>
            <Link href="#how-to-apply" onClick={() => setMenuOpen(false)}>How to Apply</Link>
            <Link href="#get-involved" onClick={() => setMenuOpen(false)}>Get Involved</Link>
            <Link href="#faq" onClick={() => setMenuOpen(false)}>FAQ</Link>
            <Link href="#contact" onClick={() => setMenuOpen(false)}>Contact</Link>
          </nav>
        )}
      </header>

      <section className="aid-hero">
        <div className="aid-hero-copy">
          <p>Believing in people. Investing in potential.</p>
          <h1>We provide financial support to individuals ready to learn, build and create change, for themselves and for the communities around them.</h1>
          <div className="mt-9 flex flex-wrap gap-3" style={{ marginTop: "32px" }}>
            <Link href="/register" className="aid-btn">Apply for Support</Link>
            <a href="#get-involved" className="aid-btn outline">Become a Partner</a>
          </div>
        </div>
        <div className="aid-hero-media">
          <video autoPlay muted loop playsInline poster="https://aid-foundation.com/wp-content/uploads/2023/08/home-vorteile-1-1024x779.webp">
            <source src="https://aid-foundation.com/wp-content/uploads/2023/08/AIDmyGenerationSymposium-Short.mp4" type="video/mp4" />
          </video>
          <div className="aid-media-cards">
            <div className="aid-media-card">
              <img src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=85" alt="LAFONDATION student" />
            </div>
            <div className="aid-media-card">
              <img src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=85" alt="LAFONDATION entrepreneur" />
            </div>
          </div>
        </div>
      </section>

      <section className="aid-intro" id="story">
        <div className="aid-intro-inner">
          <div className="aid-intro-quote">
            <blockquote>Every great change begins with one person who is given a chance.</blockquote>
          </div>
          <div className="aid-intro-copy">
            <p>A young woman has a business plan but no capital. A student has earned a place at university but cannot pay the fees. A farmer knows how to double her harvest if only she could afford the tools.</p>
            <p>The ability is already there. What is missing is the means.</p>
          </div>
        </div>
      </section>

      <section className="aid-about" id="about">
        <div className="aid-about-copy">
          <h2>About us</h2>
          <h3>Our story</h3>
          <p>LAFONDATION was founded in 2021 by a small group of supporters and practitioners after seeing capable people held back by one thing: they could not access money at the moment it mattered. Banks asked for collateral they did not have. Family had already given all it could. We created the foundation to stand in that gap.</p>
          <p>Our mission is to empower individuals with the funding, guidance and connections they need to turn their goals into lasting progress. Our vision is a world where no worthy dream is abandoned simply for lack of money.</p>
          <Link href="/register">Apply for Support</Link>
        </div>
        <div className="aid-about-image">
          <img src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=85" alt="People building a better future" />
        </div>
      </section>

      <section className="aid-values" id="values">
        <h2 className="aid-values-title">Our values</h2>
        {values.map((value) => (
          <article key={value.title}>
            <h3>{value.title}</h3>
            <p>{value.text}</p>
          </article>
        ))}
      </section>

      <section className="aid-events" id="programmes">
        <div className="aid-events-intro">
          <blockquote>Funding for the work that changes lives.</blockquote>
        </div>
        <div className="aid-events-grid">
          {programs.map(({ icon: Icon, title, copy }) => (
            <article key={title}>
              <Icon size={30} strokeWidth={1.8} />
              <h2>{title}</h2>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="aid-criteria" id="who-can-apply">
        <div>
          <h2>Who can apply</h2>
          <p>You may apply if you:</p>
          <ul className="aid-checklist">
            <li>Are at least 18 years old and live in the countries and regions where we work.</li>
            <li>Have a clear goal and a realistic plan to reach it.</li>
            <li>Can show how the funds will be used.</li>
            <li>Are willing to report on your progress.</li>
          </ul>
          <p className="aid-note">We do not fund debt repayment, political campaigns, gambling or activities that are against the law.</p>
        </div>
        <div className="aid-about-image">
          <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=85" alt="Applicants ready to move forward" />
        </div>
      </section>

      <section className="aid-steps" id="how-to-apply">
        <h2>How to apply</h2>
        <div className="aid-steps-grid">
          {steps.map((step, index) => (
            <article key={step.title}>
              <span className="aid-step-number">{String(index + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
        <p className="aid-steps-note">Applications are free. LAFONDATION will never ask you to pay a fee to receive funding.</p>
      </section>

      <section className="aid-involve" id="get-involved">
        <h2>Get involved</h2>
        <div className="aid-involve-grid">
          <article className="aid-involve-card aid-involve-light">
            <h3>Donate</h3>
            <p>Your gift can pay for a course, a first set of tools or the stock that opens a small shop. We publish quarterly how donations are used.</p>
            <Link href="/register">Donate</Link>
          </article>
          <article className="aid-involve-card">
            <h3>Partner with us</h3>
            <p>We welcome companies, institutions and organisations that want to fund a programme, sponsor a group of applicants or share expertise.</p>
            <Link href="/register">Partner with us</Link>
          </article>
          <article className="aid-involve-card aid-involve-dark">
            <h3>Mentor</h3>
            <p>Money opens the door, and experience helps people walk through it. Offer a few hours a month to guide someone in your field.</p>
            <Link href="/register">Offer your time</Link>
          </article>
        </div>
      </section>

      <section className="aid-faq" id="faq">
        <h2>Frequently asked questions</h2>
        <div className="aid-faq-grid">
          {faqs.map((item) => (
            <article key={item.question} className="aid-faq-item">
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="aid-footer" id="contact">
        <div className="aid-footer-grid">
          <div>
            <h3>Contact us</h3>
            <p>
              <strong>LAFONDATION</strong>
              <br />
              123 Foundation Way, Suite 100
              <br />
              Springfield, ST 00000
            </p>
            <p>contact@lafondation.org<br />+1 (555) 010-0100</p>
            <p>Registration number: 123456 — Registrar of Associations</p>
          </div>
          <div>
            <h3>Quick links</h3>
            <Link href="#about">About us</Link>
            <Link href="#programmes">Our Programmes</Link>
            <Link href="#who-can-apply">Who Can Apply</Link>
            <Link href="#how-to-apply">How to Apply</Link>
            <Link href="/register">Apply for Support</Link>
          </div>
          <div>
            <h3>More</h3>
            <Link href="#faq">FAQ</Link>
            <Link href="#get-involved">Get Involved</Link>
            <Link href="#">Privacy policy</Link>
            <Link href="#">Terms</Link>
          </div>
          <div className="aid-footer-mark">
            <img src="https://aid-foundation.com/wp-content/uploads/2023/08/logo.svg" alt="LAFONDATION" />
          </div>
        </div>
        <p className="aid-footer-note">If someone asks you for money in our name, do not pay. Report it to us at contact@lafondation.org.</p>
      </footer>
    </main>
  );
}