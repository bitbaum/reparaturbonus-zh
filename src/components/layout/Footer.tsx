import Link from 'next/link';
import { ROUTES } from '@/lib/constants/routes';

export default function Footer() {
  return (
    <footer className="bg-brand-strong text-on-brand">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <div className="mb-4">
              <Link
                href={ROUTES.HOME}
                className="inline-block group hover:opacity-80 transition-opacity duration-200"
              >
                <span className="text-lg font-bold">Reparaturbonus Zürich</span>
              </Link>
            </div>
            <p className="text-on-brand/80 mb-4">
              Förderung einer nachhaltigen Reparaturkultur in Zürich durch Belohnungen für
              Reparaturen statt Neukauf.
            </p>
            <p className="text-on-brand/60 text-sm">
              Ein unabhängiger Prototyp, kein Angebot der Stadt Zürich. Hier ausgestellte Codes sind
              nicht einlösbar. Das offizielle Programm:
              <a
                href="https://www.stadt-zuerich.ch/web/de/umwelt-und-energie/klima/kreislaufwirtschaft/reparaturfoerderung.html"
                className="underline hover:text-on-brand"
              >
                Reparaturförderung der Stadt Zürich
              </a>
              .
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-on-brand/90 uppercase tracking-wide mb-4">
              Schnellzugriff
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href={ROUTES.SHOPS}
                  className="text-on-brand/80 hover:text-on-brand transition-colors duration-200"
                >
                  Werkstätten finden
                </Link>
              </li>
              <li>
                <Link
                  href={ROUTES.WHY_REPAIR}
                  className="text-on-brand/80 hover:text-on-brand transition-colors duration-200"
                >
                  Warum reparieren?
                </Link>
              </li>
              <li>
                <Link
                  href={ROUTES.DASHBOARD}
                  className="text-on-brand/80 hover:text-on-brand transition-colors duration-200"
                >
                  Mein Dashboard
                </Link>
              </li>
              <li>
                <Link
                  href={ROUTES.AUTH.SIGNUP}
                  className="text-on-brand/80 hover:text-on-brand transition-colors duration-200"
                >
                  Registrieren
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-sm font-semibold text-on-brand/90 uppercase tracking-wide mb-4">
              Support
            </h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="/how-it-works"
                  className="text-on-brand/80 hover:text-on-brand transition-colors duration-200"
                >
                  So funktioniert es
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-on-brand/20">
          <p className="text-center text-on-brand/60 text-sm">
            © 2026 bitbaum. Prototyp, nicht von der Stadt Zürich betrieben.
          </p>
        </div>
      </div>
    </footer>
  );
}
