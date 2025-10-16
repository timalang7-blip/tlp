'use client';
import React from 'react';
import { Instagram, Mail } from 'lucide-react';

const LOGO_SRC = "/logo.png";
const HERO_YT_ID = "TIadjNM1Kls";
const PLAYLIST_ID = "PLRq7byYSRP7i6wsGB6cHTnT9wCn4z5Q44";
const CONTACT_EMAIL = "tim@lang.ch";
const IG_USERNAME = "timlangproductions";

const btnAccent = "inline-block bg-brand-blue text-white hover:brightness-125 transition-colors rounded-xl px-6 py-3 font-semibold";
const btnLight = "inline-block bg-white text-black hover:bg-neutral-200 transition-colors rounded-xl px-6 py-3 font-semibold";
const field = "w-full rounded-xl bg-neutral-900 text-white placeholder-gray-400 border border-white/20 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue outline-none px-3 py-3";

function Header() {
  return (
    <header className="sticky top-0 z-40 bg-black/70 backdrop-blur border-b border-white/10">
      <div className="container py-3 flex items-center justify-center">
        <a href="#home" className="block">
          <img src={LOGO_SRC} alt="Tim Lang Productions" className="h-12 md:h-16 w-auto" />
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="border-b border-white/10 bg-black">
      <div className="container py-10 md:py-16 text-center">
        <p className="uppercase tracking-[.3em] text-sm text-gray-400 mb-6">Latest work</p>
        <h1 className="sr-only">Tim Lang Productions – Musikvideos, Image- & Werbevideos</h1>
        <div className="rounded-2xl overflow-hidden shadow-soft border border-white/10 bg-black">
          <div className="aspect-video w-full">
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${HERO_YT_ID}?rel=0&modestbranding=1&start=229&autoplay=0&mute=0`}
              title="Tim Lang — Latest Work"
              frameBorder="0"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>
        <div className="mt-6 flex justify-center gap-3">
          <a href="#portfolio" className={btnLight}>Portfolio ansehen</a>
          <a href="#kontakt" className={btnAccent}>Projekt anfragen</a>
        </div>
      </div>
    </section>
  );
}

function Portfolio() {
  return (
    <section id="portfolio" className="border-t border-white/10 bg-neutral-900">
      <div className="container py-16">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold">Portfolio</h2>
        </div>
        <div className="rounded-2xl overflow-hidden border border-white/15 shadow-soft">
          <script src="https://cdn.lightwidget.com/widgets/lightwidget.js"></script>
          <iframe
            src="//lightwidget.com/widgets/f7b7821c911d563c8bf8325a72462291.html"
            scrolling="no"
            className="lightwidget-widget w-full"
            style={{ border: 0, width: "100%", height: "620px", overflow: "hidden" }}
            allowtransparency="true"
          />
        </div>
      </div>
    </section>
  );
}

function MusicVideos() {
  return (
    <section id="musikvideos" className="border-t border-white/10 bg-black">
      <div className="container py-16">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold">Musikvideos</h2>
          <p className="text-gray-400 mt-2">Playlist-Ansicht – mehrere Videos auswählbar</p>
        </div>
        <div className="rounded-2xl overflow-hidden border border-white/15 shadow-soft bg-black">
          <div className="w-full" style={{ height: "720px" }}>
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/videoseries?list=${PLAYLIST_ID}&rel=0&modestbranding=1`}
              title="Tim Lang – Musikvideos Playlist"
              frameBorder="0"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="kontakt" className="border-t border-white/10 bg-neutral-900">
      <div className="container py-16">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold">Kontakt</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div className="space-y-4">
            <div className="flex flex-col gap-3">
              <a href={`https://instagram.com/${IG_USERNAME}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-gray-200 hover:text-white">
                <Instagram className="w-5 h-5" /> @{IG_USERNAME}
              </a>
              <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex items-center gap-2 text-gray-200 hover:text-white">
                <Mail className="w-5 h-5" /> {CONTACT_EMAIL}
              </a>
            </div>
          </div>
          <div className="rounded-2xl bg-neutral-950 border border-white/15 shadow-soft p-6">
            <form action={`mailto:${CONTACT_EMAIL}`} method="post" encType="text/plain" className="grid gap-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-100">Name</label>
                  <input name="name" placeholder="Dein Name" className={field} />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-100">E-Mail</label>
                  <input name="email" type="email" placeholder="dein@email.ch" className={field} />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-100">Nachricht</label>
                <textarea name="message" rows="5" placeholder="Worum geht's? Ziel/Stimmung, Timing, Budgetrahmen (optional). Links sind willkommen." className={field} />
              </div>
              <div className="flex gap-3">
                <button type="submit" className={btnAccent}>Nachricht senden</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-black border-t border-white/10">
      <div className="container py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-gray-400">© {new Date().getFullYear()} Tim Lang Productions</p>
        <div className="flex items-center gap-4">
          <a href={`https://instagram.com/${IG_USERNAME}`} target="_blank" rel="noreferrer" className="text-gray-200 hover:text-white">
            <Instagram className="w-5 h-5" />
          </a>
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-gray-200 hover:text-white">
            <Mail className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function Page() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <Hero />
      <Portfolio />
      <MusicVideos />
      <Contact />
      <Footer />
    </div>
  );
}
