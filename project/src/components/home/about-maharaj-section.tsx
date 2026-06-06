'use client';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AboutMaharajSection() {
    const maharajImage = {
        imageUrl: "https://picsum.photos/seed/maharaj/400/400",
        description: "Portrait of the Maharaj",
        imageHint: "indian priest",
    };

    return (
        <section id="about-maharaj" className="scroll-mt-20">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-center text-3xl md:text-4xl">About the Maharaj</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col md:flex-row items-center gap-8">
                    <div className="relative w-40 h-40 md:w-56 md:h-56 rounded-full overflow-hidden flex-shrink-0">
                    <Image
                        src={maharajImage.imageUrl}
                        alt={maharajImage.description}
                        fill
                        className="object-cover"
                        data-ai-hint={maharajImage.imageHint}
                    />
                    </div>
                    <p className="text-muted-foreground text-lg text-center md:text-left">
                    Our revered Maharaj is a distinguished Vedic scholar with over 30 years of experience in performing sacred rituals and offering spiritual guidance. His profound knowledge of ancient scriptures and compassionate approach has helped countless individuals find peace, prosperity, and spiritual fulfillment. He is dedicated to preserving and sharing the timeless wisdom of Vedic traditions.
                    </p>
                </CardContent>
            </Card>
        </section>
    );
}
