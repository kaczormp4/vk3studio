import AnimatedHeadline from "./components/AnimatedHeadline";
import Header from "./components/Header";
import KontaktRezerwacja from "./components/KontaktRezerwacja";
import Oferta from "./components/Oferta";
import Section from "./components/Section";
import VideoHero from "./components/VideoHero";

export default function HomePage() {
  return (
    <main className="bg-black text-white">
      <Header />

      {/* HERO */}
      <section className="snap-start min-h-[100dvh]">
        <VideoHero
          poster="/images/studio-poster.jpg"
          sources={[{ src: "/images/v0.mp4", type: "video/mp4" }]}
        >
          <AnimatedHeadline />
        </VideoHero>
      </section>

      {/* SEKCJE */}
      <section className="snap-start min-h-[100dvh]">
        <Section id="oferta" title="Oferta">
          <Oferta />
        </Section>
      </section>
      {/* 
      <section className="snap-start min-h-[100dvh]">
        <Section id="portfolio" title="Portfolio">
          <div className="h-80 rounded-2xl border border-white/10 bg-white/5" />
        </Section>
      </section>

      <section className="snap-start min-h-[100dvh]">
        <Section id="sprzet" title="Sprzęt">
          <div className="h-80 rounded-2xl border border-white/10 bg-white/5" />
        </Section>
      </section>

      <section className="snap-start min-h-[100dvh]">
        <Section id="artysci" title="Artyści">
          <div className="h-80 rounded-2xl border border-white/10 bg-white/5" />
        </Section>
      </section>

      <section className="snap-start min-h-[100dvh]">
        <Section id="cennik" title="Cennik">
          <div className="h-80 rounded-2xl border border-white/10 bg-white/5" />
        </Section>
      </section> */}

      <section className="snap-start min-h-[100dvh]">
        <Section id="kontakt" title="Kontakt + rezerwacja">
          <KontaktRezerwacja />
        </Section>
      </section>

      {/* <section className="snap-start min-h-[100dvh]">
        <footer id="social" className="border-t border-white/10 bg-black/80">
          <div className="mx-auto max-w-6xl px-6 py-10 text-white/70">
            Social media…
          </div>
        </footer>
      </section> */}
    </main>
  );
}
