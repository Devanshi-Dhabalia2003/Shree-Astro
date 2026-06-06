'use client';

import { useEffect, useMemo, useState } from 'react';
import { getMyBookings, requestCancelBooking } from '@/services/api';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

/* ---------- TYPES ---------- */
type Booking = {
  _id: string;
  poojaName: string;
  poojaDescription: string; // ✅ ADDED
  status: 'confirmed' | 'pending' | 'cancel_requested' | 'cancelled';
};

export default function MyBookingsPage() {
  const { toast } = useToast();
  const router = useRouter();

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [sortAsc, setSortAsc] = useState(true);
  const [cancelingId, setCancelingId] = useState<string | null>(null);

  /* ---------- AUTH + FETCH ---------- */
  useEffect(() => {
    const token = localStorage.getItem('token');

    if (!token) {
      toast({
        variant: 'destructive',
        title: 'Login Required',
        description: 'Please login to view your bookings.',
      });
      router.push('/login');
      return;
    }

    getMyBookings()
      .then(setBookings)
      .catch(() => router.push('/login'))
      .finally(() => setLoading(false));
  }, [router, toast]);

  /* ---------- FILTER + SORT ---------- */
  const filteredBookings = useMemo(() => {
    return bookings
      .filter(b =>
        b.poojaName.toLowerCase().includes(search.toLowerCase())
      )
      .sort((a, b) =>
        sortAsc
          ? a.poojaName.localeCompare(b.poojaName)
          : b.poojaName.localeCompare(a.poojaName)
      );
  }, [bookings, search, sortAsc]);

  /* ---------- SPLIT BY STATUS ---------- */
  const upcoming = filteredBookings.filter(b =>
    ['confirmed', 'pending', 'cancel_requested'].includes(b.status)
  );

  const past = filteredBookings.filter(b => b.status === 'cancelled');

  /* ---------- CANCEL ---------- */
  const handleCancel = async (booking: Booking) => {
    const confirmed = window.confirm(
      `Send cancellation request for "${booking.poojaName}" to Maharaj?`
    );

    if (!confirmed) return;

    try {
      setCancelingId(booking._id);

      await requestCancelBooking(booking._id);

      setBookings(prev =>
        prev.map(b =>
          b._id === booking._id
            ? { ...b, status: 'cancel_requested' }
            : b
        )
      );

      toast({
        title: 'Request Sent',
        description: 'Cancellation request sent to Maharaj for approval.',
      });
    } catch (err: any) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: err.message || 'Failed to send request',
      });
    } finally {
      setCancelingId(null);
    }
  };

  /* ---------- LOADING ---------- */
  if (loading) {
    return (
      <div className="flex justify-center mt-20">
        <Loader2 className="h-6 w-6 animate-spin" />
      </div>
    );
  }

  /* ---------- UI ---------- */
  return (
    <div className="container py-10 space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">My Pooja Bookings</CardTitle>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="flex flex-col md:flex-row gap-4 md:justify-between">
            <Input
              placeholder="Search by pooja name..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="md:max-w-sm"
            />
            <Button variant="outline" onClick={() => setSortAsc(p => !p)}>
              Sort {sortAsc ? 'A–Z ↑' : 'Z–A ↓'}
            </Button>
          </div>

          <BookingTable
            title="Upcoming Bookings"
            bookings={upcoming}
            onCancel={handleCancel}
            cancelingId={cancelingId}
            showCancel
          />

          <BookingTable
            title="Past & Cancelled Bookings"
            bookings={past}
          />
        </CardContent>
      </Card>
    </div>
  );
}

/* ---------- STATUS BADGE ---------- */
function StatusBadge({ status }: { status: string }) {
  const base = 'px-2 py-1 rounded text-xs font-medium';

  if (status === 'confirmed')
    return <span className={`${base} bg-green-100 text-green-700`}>Confirmed</span>;

  if (status === 'pending')
    return <span className={`${base} bg-yellow-100 text-yellow-700`}>Pending</span>;

  if (status === 'cancel_requested')
    return <span className={`${base} bg-blue-100 text-blue-700`}>Requested</span>;

  return <span className={`${base} bg-red-100 text-red-700`}>Cancelled</span>;
}

/* ---------- TABLE ---------- */
function BookingTable({
  title,
  bookings,
  onCancel,
  cancelingId,
  showCancel = false,
}: {
  title: string;
  bookings: Booking[];
  onCancel?: (b: Booking) => void;
  cancelingId?: string | null;
  showCancel?: boolean;
}) {
  if (!bookings.length) {
    return (
      <p className="text-muted-foreground">
        {title}: No records found.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      <h2 className="text-lg font-semibold">{title}</h2>
      <div className="overflow-x-auto rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Pooja</TableHead>
              <TableHead>Status</TableHead>
              {showCancel && (
                <TableHead className="text-right">Action</TableHead>
              )}
            </TableRow>
          </TableHeader>

          <TableBody>
            {bookings.map(b => (
              <TableRow key={b._id}>
                {/* ✅ NAME + DESCRIPTION */}
                <TableCell>
                  <div className="space-y-1">
                    <p className="font-medium">{b.poojaName}</p>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {b.poojaDescription}
                    </p>
                  </div>
                </TableCell>

                <TableCell>
                  <StatusBadge status={b.status} />
                </TableCell>

                {showCancel && (
                  <TableCell className="text-right">
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={
                        b.status === 'cancel_requested' ||
                        b.status === 'cancelled' ||
                        cancelingId === b._id
                      }
                      onClick={() => onCancel?.(b)}
                    >
                      {cancelingId === b._id ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : b.status === 'cancel_requested' ? (
                        'Processing'
                      ) : b.status === 'cancelled' ? (
                        'Cancelled'
                      ) : (
                        'Request Cancel'
                      )}
                    </Button>
                  </TableCell>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}