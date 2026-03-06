export default function KontaktRezerwacja() {
  return (
    <section
      id="kontakt"
      className="bg-black text-white"
      aria-labelledby="kontakt-heading"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium uppercase tracking-[0.22em] text-white/70">
          Kontakt + rezerwacja
        </div>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
          <div>
            <h2
              id="kontakt-heading"
              className="text-3xl font-black leading-tight sm:text-4xl lg:text-5xl"
            >
              Skontaktuj się i zarezerwuj termin
              <span className="block text-white/70">
                dopasowany do Twojego projektu.
              </span>
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-8 text-white/80 sm:text-lg">
              Każdy projekt wyceniam indywidualnie — w zależności od zakresu
              pracy, rodzaju materiału i oczekiwanego efektu końcowego. Napisz,
              czego potrzebujesz, a wrócę do Ciebie z konkretną propozycją
              współpracy.
            </p>

            <p className="mt-5 max-w-2xl text-base leading-8 text-white/68 sm:text-lg">
              Jeśli interesuje Cię realizacja, mix, master, kompleksowa obróbka
              dźwięku albo nagranie podcastu, najlepiej odezwij się
              bezpośrednio. To najszybsza droga, żeby ustalić szczegóły, zakres
              i dostępne terminy.
            </p>
          </div>

          <div className="grid gap-4">
            {/* WYCENA */}
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-white/92">
                Indywidualna wycena
              </h3>
              <p className="mt-3 text-sm leading-7 text-white/65">
                Każda realizacja jest inna, dlatego wycena ustalana jest po
                krótkim kontakcie i poznaniu szczegółów projektu.
              </p>
            </div>

            {/* REZERWACJA */}
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-white/92">
                Rezerwacja terminu
              </h3>
              <p className="mt-3 text-sm leading-7 text-white/65">
                Napisz wiadomość, opisz czego potrzebujesz i podaj orientacyjny
                termin — odpowiem z informacją o dostępności.
              </p>
            </div>

            {/* SOCIAL */}
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-white/92">
                Social media
              </h3>

              <div className="mt-4 grid gap-3">
                <p className="text-sm text-white/60">
                  Najszybsza forma kontaktu:
                </p>

                <a
                  href="https://www.facebook.com/Vk3Studio"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-white/90"
                >
                  Napisz na Facebooku
                </a>

                <a
                  href="https://www.instagram.com/vk3studio/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Napisz na Instagramie
                </a>
              </div>
            </div>

            {/* LOKALIZACJA */}
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-white/92">
                Lokalizacja studia
              </h3>

              <div className="mt-4 space-y-3 text-sm text-white/75">
                <p>
                  <span className="block text-white/50 text-xs uppercase tracking-wider">
                    Adres
                  </span>
                  <a
                    href="https://share.google/OzcV0LlRWvOLIwsPd"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition"
                  >
                    Partyzantów 11
                    <br />
                    41-200 Sosnowiec
                  </a>
                </p>

                <p>
                  <span className="block text-white/50 text-xs uppercase tracking-wider">
                    Telefon
                  </span>
                  <a
                    href="tel:+48880454409"
                    className="text-white hover:text-white/80 transition"
                  >
                    880 454 409
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
