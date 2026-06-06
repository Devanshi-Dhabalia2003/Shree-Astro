import type { ComponentType } from 'react';
import { Car, Home, ShoppingCart, Sparkles, Star, Users } from 'lucide-react';
import { getApiUrl } from '@/config/api-config';

const API = getApiUrl();

/* ============================
   SERVICE / POOJA TYPES
============================ */

export type Service = {
  _id: string; // MongoDB ID
  name: string;
  description: string;
  price: number;
  duration: string;
  icon: string;      // lucide icon name from DB
  image: string;    // image URL or path
  isActive?: boolean;
};

/* ============================
   API FETCH (SERVICES)
============================ */

export const getServices = async (): Promise<Service[]> => {
  const res = await fetch(
    `${API}/api/poojas`,
    { cache: 'no-store' }
  );

  if (!res.ok) {
    throw new Error('Failed to fetch services');
  }

  return res.json();
};

/* ============================
   USER TYPES
============================ */

export type UserRole = 'customer' | 'admin' | 'superadmin' | 'guest';

export type User = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt: string;
  address?: string;
  phone?: string;
  signInProvider?: string;
};

/* ============================
   BOOKING TYPES
============================ */

export type Booking = {
  id: string;
  userId: string;
  service: string; // service / pooja ID
  date: string;
  time: string;
  name: string;
  email: string;
  phone: string;
  createdAt: {
    seconds: number;
    nanoseconds: number;
  };
};

export type BookingDisplay = {
  id: string;
  customerName: string;
  customerEmail: string;
  serviceName: string;
  date: string;
  time: string;
  status: 'Paid' | 'Pending';
  amount: number;
};
