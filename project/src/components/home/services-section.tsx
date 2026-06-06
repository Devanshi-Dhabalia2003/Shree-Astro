'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import { getApiUrl } from '@/config/api-config';

const API = getApiUrl();

export type Service = {
  _id: string;
  name: string;
  description: string;
  price: number;
  duration: string;
  image: string;
  isActive: boolean;
};

const ServiceCard = ({ service }: { service: Service }) => {
  const { isAuthenticated } = useAuth();

  return (
    <Card className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      {service.image && (
        <div className="aspect-video relative">
          <Image src={`${API}${service.image}`} alt={service.name} fill className="object-cover" unoptimized />
        </div>
      )}
      <CardHeader>
        <CardTitle className="font-headline">{service.name}</CardTitle>
        <CardDescription>{service.duration}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-muted-foreground">{service.description}</p>
      </CardContent>
      <CardFooter className="flex justify-between items-center">
        {isAuthenticated ? (
          <>
            <p className="text-lg font-semibold text-primary">₹{service.price.toLocaleString('en-IN')}</p>
            <Button variant="ghost" asChild>
              <a href={`/book-appointment?service=${service._id}`}>Book Now <ArrowRight className="ml-2 h-4 w-4" /></a>
            </Button>
          </>
        ) : (
          <Button variant="secondary" asChild className="w-full">
            <a href="/login">More <ArrowRight className="ml-2 h-4 w-4" /></a>
          </Button>
        )}
      </CardFooter>
    </Card>
  );
};

export default function ServicesSection() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API}/api/poojas`)
      .then(res => res.json())
      .then(data => setServices(data.filter((s: Service) => s.isActive)))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <section className="container py-12 text-center text-muted-foreground">Loading services...</section>;

  return (
    <section id="services" className="container py-12 scroll-mt-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold font-headline">Our Sacred Services</h2>
        <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">
          We offer a range of Poojas and ceremonies performed by experienced priests.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map(service => <ServiceCard key={service._id} service={service} />)}
      </div>
    </section>
  );
}
