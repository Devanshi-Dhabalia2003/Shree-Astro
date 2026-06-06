'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, User } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { getApiUrl } from '@/config/api-config';

interface Booking {
  _id: string;
  poojaName: string;
  poojaDescription?: string;
  status: 'confirmed' | 'pending' | 'cancel_requested' | 'cancelled';
  user: {
    _id: string;
    name: string;
    email: string;
    phone: string;
  };
  createdAt: string;
  updatedAt: string;
}

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-800',
  confirmed: 'bg-green-100 text-green-800',
  cancel_requested: 'bg-orange-100 text-orange-800',
  cancelled: 'bg-red-100 text-red-800',
};

export default function AdminBookings() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const { toast } = useToast();

  const fetchBookings = async () => {
    try {
      const token = localStorage.getItem('token');
      const apiUrl = getApiUrl();
      const res = await fetch(`${apiUrl}/api/admin/bookings`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setBookings(data);
    } catch (error) {
      console.error('Failed to fetch bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleStatusUpdate = async (booking: Booking, newStatus: string) => {
    try {
      const token = localStorage.getItem('token');
      const apiUrl = getApiUrl();
      
      // First update the status in database
      const res = await fetch(`${apiUrl}/api/admin/bookings/${booking._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || 'Failed to update status');
      }

      const updated = await res.json();
      setBookings(
        bookings.map((b) => (b._id === booking._id ? updated : b))
      );

      // If status changed to cancelled, send email to user
      if (newStatus === 'cancelled') {
        try {
          await fetch(`${apiUrl}/api/admin/send-cancellation-email`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
              bookingId: booking._id,
              userEmail: booking.user.email,
              poojaName: booking.poojaName,
              status: 'cancelled'
            }),
          });

          toast({
            title: 'Status Updated & Email Sent',
            description: `Booking cancelled and email sent to ${booking.user.email}`,
          });
        } catch (emailError) {
          console.error('Email sending failed:', emailError);
          toast({
            title: 'Status Updated',
            description: `Status changed to cancelled but email sending failed`,
            variant: 'destructive',
          });
        }
      } else {
        toast({
          title: 'Status Updated',
          description: `Booking status changed to ${newStatus}`,
        });
      }
    } catch (error) {
      console.error('Failed to update booking:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: error instanceof Error ? error.message : 'Failed to update status',
      });
    }
  };

  const filteredBookings =
    filterStatus === 'all'
      ? bookings
      : bookings.filter((b) => b.status === filterStatus);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-purple-200 border-t-purple-900 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading bookings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 h-full">
      {/* Header */}
      <div className="mb-6 md:mb-8">
        <h1 className="text-2xl md:text-4xl font-bold text-gray-900">Manage Bookings</h1>
        <p className="text-sm md:text-base text-gray-600 mt-2">View and manage all customer bookings</p>
      </div>

      {/* Filter Section */}
      <div className="mb-6 flex flex-col md:flex-row items-start md:items-center gap-3 md:gap-4">
        <label className="text-sm md:text-base text-gray-700 font-medium">Filter by Status:</label>
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-full md:w-56 border-2 border-gray-200">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Bookings</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="confirmed">Confirmed</SelectItem>
            <SelectItem value="cancel_requested">Cancel Requested</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-3 md:space-y-4">
        {filteredBookings.length === 0 ? (
          <Card className="border-0 shadow-lg bg-white">
            <CardContent className="py-8 md:py-12 text-center text-gray-500">
              <p className="text-base md:text-lg">No bookings found</p>
              <p className="text-xs md:text-sm mt-2">Try changing your filter or create new bookings</p>
            </CardContent>
          </Card>
        ) : (
          filteredBookings.map((booking) => (
            <Card key={booking._id} className="hover:shadow-md transition">
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                  {/* Pooja Name */}
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Pooja</p>
                    <p className="text-lg font-semibold">{booking.poojaName}</p>
                    {booking.poojaDescription && (
                      <p className="text-sm text-gray-600 mt-1">{booking.poojaDescription}</p>
                    )}
                  </div>

                  {/* User Info */}
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Customer</p>
                    <p className="text-lg font-semibold">{booking.user.name}</p>
                    <p className="text-sm text-gray-600">{booking.user.email}</p>
                    <p className="text-sm text-gray-600">{booking.user.phone}</p>
                  </div>

                  {/* Booking Date */}
                  <div>
                    <p className="text-sm text-gray-500 mb-1 flex items-center gap-2">
                      <Calendar className="w-4 h-4" /> Booked On
                    </p>
                    <p className="text-sm">
                      {new Date(booking.createdAt).toLocaleDateString()}
                    </p>
                    <p className="text-sm font-semibold">
                      {new Date(booking.createdAt).toLocaleTimeString()}
                    </p>
                  </div>

                  {/* Status */}
                  <div>
                    <p className="text-sm text-gray-500 mb-2">Status</p>
                    <Select
                      value={booking.status}
                      onValueChange={(newStatus) =>
                        handleStatusUpdate(booking, newStatus)
                      }
                    >
                      <SelectTrigger>
                        <Badge
                          className={statusColors[booking.status as keyof typeof statusColors]}
                        >
                          {booking.status}
                        </Badge>
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="confirmed">Confirmed</SelectItem>
                        <SelectItem value="cancel_requested">
                          Cancel Requested
                        </SelectItem>
                        <SelectItem value="cancelled">Cancelled</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="border-t pt-4 flex justify-between text-xs text-gray-500">
                  <span>Created: {new Date(booking.createdAt).toLocaleString()}</span>
                  <span>Updated: {new Date(booking.updatedAt).toLocaleString()}</span>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}