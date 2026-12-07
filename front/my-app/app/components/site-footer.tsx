"use client";

import Link from "next/link";
import BackToTop from "./back-to-top";
import { useLanguage } from "./language-provider";

const currentYear = new Date().getFullYear();

const links = [
  { label: { hr: "Naslovna", en: "Home" }, href: "/#naslovna" },
  {
    label: { hr: "Stanovi u prodaji", en: "Apartments for sale" },
    href: "/prodaja-stanova",
  },
  {
    label: { hr: "Izgrađeni objekti", en: "Completed projects" },
    href: "/izgradeni-objekti",
  },
  { label: { hr: "Aktualnosti", en: "News" }, href: "/aktualnosti" },
  { label: { hr: "O nama", en: "About us" }, href: "/o-nama" },
  { label: { hr: "Kontakt", en: "Contact" }, href: "/#kontakt" },
];

export default function SiteFooter() {
  const { language } = useLanguage();
  const isEnglish = language === "en";

  return (
    <>
      <footer className="site-footer">
        <div className="site-footer__inner">
          <div className="site-footer__brand">
            {/* <p className="site-footer__eyebrow">
              {isEnglish ? "Quality that lasts" : "Kvaliteta koja traje"}
            </p> */}
            <h2 className="site-footer__title">
              <span>Petrušić</span>
              <span>Gradnja</span>
            </h2>
            <p>
              {isEnglish
                ? "From the first conversation to the keys to your new home, we build quality that lasts."
                : "Od prvog razgovora do ključeva vašeg novog doma — gradimo kvalitetu koja traje."}
            </p>
            <Link className="site-footer__contact" href="/#kontakt">
              <span>
                {isEnglish
                  ? "Let’s talk about your project"
                  : "Razgovarajmo o vašem projektu"}
              </span>
              <span className="site-footer__contact-arrow" aria-hidden="true">
                ↗
              </span>
            </Link>
          </div>

          <nav
            className="site-footer__column"
            aria-label={isEnglish ? "Footer navigation" : "Podnožje stranice"}
          >
            <h2 className="site-footer__heading">
              {isEnglish ? "Explore" : "Istražite"}
            </h2>
            <ul>
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <span>{link.label[language]}</span>
                    <span
                      className="site-footer__link-arrow"
                      aria-hidden="true"
                    >
                      ↗
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="site-footer__bar">
          <span>
            © {currentYear} Petrušić gradnja.{" "}
            {isEnglish ? "All rights reserved." : "Sva prava pridržana."}
          </span>
        </div>
      </footer>
      <BackToTop />
    </>
  );
}
