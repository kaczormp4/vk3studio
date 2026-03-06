import Link from "next/link";
import MobileMenu from "./MobileMenu";

const NAV = [
  { href: "#oferta", label: "Oferta" },
  // { href: "#portfolio", label: "Portfolio" },
  // { href: "#sprzet", label: "Sprzęt" },
  // { href: "#artysci", label: "Artyści" },
  // { href: "#cennik", label: "Cennik" },
  { href: "#kontakt", label: "Kontakt + rezerwacja" },
  // { href: "#social", label: "Social media" },
] as const;

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-[60] border-b border-white/10 bg-black/35 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link
          href="#"
          className="text-sm font-semibold tracking-wide text-white/90"
        >
          VK3
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-6 md:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-white/80 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Mobile burger */}
        <div className="md:hidden">
          <MobileMenu
            items={NAV as unknown as { href: string; label: string }[]}
          />
        </div>
      </div>
    </header>
  );
}
