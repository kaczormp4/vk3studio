import Image from "next/image";
import ofmat from "../../public/images/oferta-mateusz.jpg";

export default function Oferta() {
  return (
    <section
      id="oferta"
      className="bg-black text-white"
      aria-labelledby="oferta-heading"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-start lg:gap-16">
        <div>
          <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium uppercase tracking-[0.22em] text-white/70">
            Oferta
          </div>

          <h2
            id="oferta-heading"
            className="mt-6 text-3xl font-black leading-tight sm:text-4xl lg:text-5xl"
          >
            Profesjonalne brzmienie
            <span className="block text-white/70">
              od pierwszego nagrania do finalnego masteru.
            </span>
          </h2>

          <p className="mt-6 text-base leading-8 text-white/80 sm:text-lg">
            Cześć, nazywam się Mateusz. Od ponad 10 lat zajmuję się realizacją
            dźwięku i kompleksową obróbką materiału audio. Jeśli chcesz nagrać
            swoją muzykę, podcast albo oddać materiał do profesjonalnego mixu i
            masteringu — jesteś w odpowiednim miejscu.
          </p>

          <p className="mt-5 text-base leading-8 text-white/68 sm:text-lg">
            Tworzę przestrzeń, w której liczy się nie tylko najwyższa jakość
            brzmienia, ale też komfort pracy, cierpliwość i indywidualne
            podejście do każdej osoby po drugiej stronie mikrofonu. Niezależnie
            od tego, czy dopiero zaczynasz, czy działasz już świadomie i
            profesjonalnie — pomogę Ci wydobyć z materiału pełny potencjał.
          </p>

          <p className="mt-5 text-base leading-8 text-white/68 sm:text-lg">
            Pracuję na światowej klasy sprzęcie, który pozwala osiągnąć
            selektywne, nowoczesne i dopracowane brzmienie. Od realizacji, przez
            mix, aż po finalny master — każdy etap powstaje z dbałością o detal,
            emocje i finalny efekt, który naprawdę robi różnicę.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-white/92">
                Kompleksowa realizacja
              </h3>
              <p className="mt-3 text-sm leading-7 text-white/65">
                Nagranie, obróbka, mix i master w jednym miejscu — spójnie,
                profesjonalnie i bez kompromisów.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-white/92">
                Premium sound
              </h3>
              <p className="mt-3 text-sm leading-7 text-white/65">
                Światowej klasy sprzęt, dopracowany workflow i brzmienie gotowe
                na streaming, publikację i profesjonalny odsłuch.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-white/92">
                Indywidualne podejście
              </h3>
              <p className="mt-3 text-sm leading-7 text-white/65">
                Komfortowa atmosfera, cierpliwość i pełne skupienie na tym, żeby
                wyciągnąć z Ciebie i Twojego materiału maksimum jakości.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-white/92">
                Dla każdego poziomu
              </h3>
              <p className="mt-3 text-sm leading-7 text-white/65">
                Wokaliści, raperzy, podcasty, początkujący i zaawansowani —
                niezależnie od etapu, liczy się końcowy efekt.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#kontakt"
              className="inline-flex h-11 items-center justify-center rounded-xl bg-white px-6 text-sm font-semibold text-black transition hover:bg-white/90"
            >
              Zarezerwuj sesję
            </a>

            {/* <a
              href="#portfolio"
              className="inline-flex h-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 px-6 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Zobacz portfolio
            </a> */}
          </div>
        </div>

        <div className="self-start">
          <div className="lg:sticky lg:top-24">
            <div className="relative mx-auto w-full max-w-[420px] overflow-hidden rounded-[28px] border border-white/10 bg-white/5 shadow-[0_20px_80px_rgba(0,0,0,0.45)] aspect-[9/14]">
              <Image
                src={ofmat}
                alt="Mateusz w studio nagrań"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 420px"
              />
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.05)_0%,rgba(0,0,0,0.18)_45%,rgba(0,0,0,0.45)_100%)]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
