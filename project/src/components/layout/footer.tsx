'use client';

import Link from 'next/link';
import Logo from '@/components/icons/logo';
import { Separator } from '@/components/ui/separator';
import { Mail, Phone } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';

export default function Footer() {
  const { isAuthenticated, loading } = useAuth();
    if (loading) return null;

  const bookAppointmentHref = isAuthenticated ? '/book-appointment' : '/login';
  const profileHref = isAuthenticated ? '/profile' : '/login';

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="flex flex-col space-y-4 md:col-span-2">
            <Link href="/" className="flex items-center space-x-2">
              <Logo className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold font-headline">Shree Astro</span>
            </Link>
            <p className="text-muted-foreground max-w-sm">
              Connecting you with ancient wisdom. Book authentic Poojas and astrological consultations with experienced priests.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-4 font-headline">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-muted-foreground hover:text-primary">
                  Home
                </Link>
              </li>

              <li>
                <Link href="/#services" className="text-muted-foreground hover:text-primary">
                  Services
                </Link>
              </li>

              {isAuthenticated && (
                <>
                  <li>
                    <Link href="/book-appointment" className="text-muted-foreground hover:text-primary">
                      Book a Pooja
                    </Link>
                  </li>
                  <li>
                    <Link href="/profile" className="text-muted-foreground hover:text-primary">
                      My Account
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4 font-headline">Contact Us</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>+1 (123) 456-7890</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>contact@shreeastro.com</span>
              </li>
            </ul>
          </div>
        </div>
        <Separator className="my-8 bg-border" />
        <div className="text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Shree Astro. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
