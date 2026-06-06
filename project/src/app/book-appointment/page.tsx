'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Loader2 } from 'lucide-react';

import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

import { getProfile, bookAppointment } from '@/services/api';
import { getApiUrl } from '@/config/api-config';

const API = getApiUrl();

type Service = {
  _id: string;
  name: string;
  description: string;
  price: number;
  duration: string;
  image: string;
  isActive: boolean;
};

const FormSchema = z.object({
  service: z.string({ required_error: 'Please select a Pooja.' }),
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(10),
});

function BookingForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { toast } = useToast();

  const defaultService = searchParams.get('service') || '';
  const [services, setServices] = useState<Service[]>([]);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [loadingServices, setLoadingServices] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      service: defaultService,
      name: '',
      email: '',
      phone: '',
    },
  });

  /* ---------- FETCH POOJAS ---------- */
  useEffect(() => {
    fetch(`${API}/api/poojas`)
      .then(res => res.json())
      .then((data: Service[]) => {
        const active = data.filter((s: Service) => s.isActive);
        setServices(active);

        const preselected = active.find(s => s._id === defaultService);
        if (preselected) setSelectedService(preselected);
      })
      .catch(() =>
        toast({
          variant: 'destructive',
          title: 'Failed to load poojas',
          description: 'Please refresh the page.',
        })
      )
      .finally(() => setLoadingServices(false));
  }, [toast, defaultService]);

  /* ---------- FETCH PROFILE ---------- */
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return router.push('/login');

    getProfile(token)
      .then(profile =>
        form.reset({
          service: defaultService,
          name: profile.name,
          email: profile.email,
          phone: profile.phone || '',
        })
      )
      .catch(() => router.push('/login'));
  }, [defaultService, form, router]);

  /* ---------- SUBMIT ---------- */
  const onSubmit = async (data: z.infer<typeof FormSchema>) => {
    if (!selectedService) return;

    setIsSubmitting(true);
    try {
      await bookAppointment({
        poojaName: selectedService.name,
        poojaDescription: selectedService.description,
      });

      toast({
        title: 'Booking Confirmed',
        description: `Your ${selectedService.name} has been booked successfully.`,
      });

      form.reset();
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Booking Failed',
        description: error?.message || 'Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container py-12">
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="text-3xl">Book a Pooja</CardTitle>
          <CardDescription>
            Select a pooja and review its details before confirmation
          </CardDescription>
        </CardHeader>

        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {/* --------- POOJA SELECT --------- */}
              <FormField
                control={form.control}
                name="service"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Pooja</FormLabel>
                    <Select
                      value={field.value}
                      onValueChange={value => {
                        field.onChange(value);
                        const svc = services.find(s => s._id === value);
                        setSelectedService(svc || null);
                      }}
                      disabled={loadingServices}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a Pooja" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {services.map(s => (
                          <SelectItem key={s._id} value={s._id}>
                            {s.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormItem>
                )}
              />

              {/* --------- POOJA DESCRIPTION (READ ONLY) --------- */}
              {selectedService && (
                <div className="rounded-md border p-4 bg-muted">
                  <p className="text-sm font-medium mb-1">Pooja Description</p>
                  <p className="text-sm text-muted-foreground">
                    {selectedService.description}
                  </p>
                </div>
              )}

              {/* --------- USER DETAILS --------- */}
              <FormField name="name" control={form.control}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <Input {...field} />
                  </FormItem>
                )}
              />

              <FormField name="email" control={form.control}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <Input {...field} />
                  </FormItem>
                )}
              />

              <FormField name="phone" control={form.control}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone</FormLabel>
                    <Input {...field} />
                  </FormItem>
                )}
              />

              <Button
                type="submit"
                className="w-full"
                disabled={isSubmitting || loadingServices}
              >
                {isSubmitting && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                Confirm Booking
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}

export default function BookAppointmentPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <BookingForm />
    </Suspense>
  );
}
