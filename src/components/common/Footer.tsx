import Link from 'next/link';
import { Briefcase } from 'lucide-react';

const navLinks = [
    { href: '/about', label: 'Tentang' },
    { href: '/contact', label: 'Kontak' },
    { href: '/info', label: 'Info' },
];

export function Footer() {
  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Briefcase className="h-7 w-7 text-primary" />
            <h1 className="text-2xl font-headline font-bold text-foreground">
              TalentPool
            </h1>
          </div>
          <nav className="flex items-center gap-6">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="mt-8 pt-6 border-t text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} TalentPool. Semua hak dilindungi undang-undang.</p>
        </div>
      </div>
    </footer>
  );
}
