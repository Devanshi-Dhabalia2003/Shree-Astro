'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AboutWebsiteSection() {
  return (
    <section>
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="font-headline text-3xl md:text-4xl">Welcome to Shree Astro</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto text-center">
              Welcome to Shree Astro, your digital sanctuary for spiritual services. Our mission is to bridge the distance between you and divine traditions by providing authentic, accessible, and personalized Vedic pujas and astrological consultations. Whether you're celebrating a milestone, seeking blessings, or navigating life's challenges, we are here to support your spiritual journey with the help of our experienced priests.
            </p>
          </CardContent>
        </Card>
    </section>
  );
}
