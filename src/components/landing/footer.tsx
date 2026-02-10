import Link from "next/link";
import { footerLinks } from "@/data/landing";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-dark-900 px-4 py-12 text-gray-400">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-4">
        <div>
          <Link href="/" className="text-xl font-bold">
            <span className="text-white">Pulse</span>
            <span className="text-mint-500">Board</span>
          </Link>
          <p className="mt-3 text-sm leading-relaxed">
            La plateforme analytics pour startups SaaS. Suivez, analysez et partagez vos metriques.
          </p>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold text-white">Produit</h4>
          <ul className="space-y-2">
            {footerLinks.produit.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="text-sm hover:text-mint-400 transition-colors">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold text-white">Entreprise</h4>
          <ul className="space-y-2">
            {footerLinks.entreprise.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="text-sm hover:text-mint-400 transition-colors">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold text-white">Legal</h4>
          <ul className="space-y-2">
            {footerLinks.legal.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="text-sm hover:text-mint-400 transition-colors">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-6xl border-t border-white/10 pt-6 text-center text-xs">
        &copy; {new Date().getFullYear()} PulseBoard. Tous droits reserves.
      </div>
    </footer>
  );
}
