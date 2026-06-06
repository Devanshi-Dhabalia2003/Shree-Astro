'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useAuth } from '@/hooks/use-auth';

export default function HeroSection() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-image');
  const { isAuthenticated } = useAuth();

  return (
    <section className="relative w-full h-[60vh] md:h-[80vh] flex items-center justify-center text-center text-white overflow-hidden">
      {heroImage && (
         <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          data-ai-hint={heroImage.imageHint}
          priority
        />
      )}
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 p-4 max-w-3xl">
        <h1 className="text-4xl md:text-6xl font-bold font-headline text-shadow-lg leading-tight">
          Experience Divine Connection & Spiritual Harmony
        </h1>
        <p className="mt-4 text-lg md:text-xl text-shadow">
          Book authentic Vedic Poojas and consultations with our trusted and experienced priests. Bring peace and prosperity to your life.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button size="lg" asChild>
            <Link href={isAuthenticated ? "/book-appointment" : "/login"}>Book a Pooja Now</Link>
          </Button>
          <Button size="lg" variant="secondary" asChild>
            <Link href="#services">Explore Services</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
