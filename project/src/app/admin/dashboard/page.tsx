'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart3, Package, Calendar, Users, AlertCircle, TrendingUp } from 'lucide-react';
import { getApiUrl } from '@/config/api-config';

interface DashboardStats {
  totalBookings: number;
  totalUsers: number;
  totalPoojas: number;
  pendingBookings: number;
  cancelRequestedBookings: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem('token');
        const apiUrl = getApiUrl();
        const res = await fetch(`${apiUrl}/api/admin/stats`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        setStats(data);
      } catch (error) {
        console.error('Failed to fetch stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-purple-200 border-t-purple-900 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 h-full">
      {/* Header */}
      <div className="mb-6 md:mb-8">
        <h1 className="text-2xl md:text-4xl font-bold text-gray-900 mb-1 md:mb-2">Dashboard</h1>
        <p className="text-sm md:text-base text-gray-600">Welcome back! Here's your admin overview.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 mb-6 md:mb-8">
        {/* Total Bookings Card */}
        <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 bg-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs md:text-sm font-semibold text-gray-600">Total Bookings</CardTitle>
            <div className="p-2 bg-blue-100 rounded-lg">
              <Calendar className="h-4 md:h-5 w-4 md:w-5 text-blue-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl md:text-3xl font-bold text-gray-900">{stats?.totalBookings || 0}</div>
            <p className="text-xs text-gray-500 mt-1">All time bookings</p>
          </CardContent>
        </Card>

        {/* Total Users Card */}
        <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 bg-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs md:text-sm font-semibold text-gray-600">Total Users</CardTitle>
            <div className="p-2 bg-green-100 rounded-lg">
              <Users className="h-4 md:h-5 w-4 md:w-5 text-green-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl md:text-3xl font-bold text-gray-900">{stats?.totalUsers || 0}</div>
            <p className="text-xs text-gray-500 mt-1">Active customers</p>
          </CardContent>
        </Card>

        {/* Total Poojas Card */}
        <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 bg-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs md:text-sm font-semibold text-gray-600">Total Poojas</CardTitle>
            <div className="p-2 bg-purple-100 rounded-lg">
              <Package className="h-4 md:h-5 w-4 md:w-5 text-purple-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl md:text-3xl font-bold text-gray-900">{stats?.totalPoojas || 0}</div>
            <p className="text-xs text-gray-500 mt-1">Available services</p>
          </CardContent>
        </Card>

        {/* Pending Actions Card */}
        <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 bg-gradient-to-br from-orange-50 to-red-50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs md:text-sm font-semibold text-orange-900">Pending Actions</CardTitle>
            <div className="p-2 bg-orange-100 rounded-lg">
              <AlertCircle className="h-4 md:h-5 w-4 md:w-5 text-orange-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl md:text-3xl font-bold text-orange-600">
              {(stats?.pendingBookings || 0) + (stats?.cancelRequestedBookings || 0)}
            </div>
            <p className="text-xs text-orange-700 mt-1">Require attention</p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Stats Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        {/* Quick Stats Card */}
        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-base md:text-lg font-bold flex items-center gap-2">
              <TrendingUp className="h-4 md:h-5 w-4 md:w-5 text-blue-600" />
              Booking Status Overview
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 md:space-y-4">
            <div className="space-y-2 md:space-y-3">
              <div className="flex items-center justify-between p-2 md:p-3 bg-yellow-50 rounded-lg border border-yellow-100 text-sm md:text-base">
                <span className="font-medium text-gray-700">Pending Bookings</span>
                <span className="text-lg md:text-xl font-bold text-yellow-600">
                  {stats?.pendingBookings || 0}
                </span>
              </div>
              <div className="flex items-center justify-between p-2 md:p-3 bg-red-50 rounded-lg border border-red-100 text-sm md:text-base">
                <span className="font-medium text-gray-700">Cancellation Requests</span>
                <span className="text-lg md:text-xl font-bold text-red-600">
                  {stats?.cancelRequestedBookings || 0}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Navigation Card */}
        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-base md:text-lg font-bold flex items-center gap-2">
              <BarChart3 className="h-4 md:h-5 w-4 md:w-5 text-purple-600" />
              Quick Navigation
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs md:text-sm text-gray-600 mb-3 md:mb-4">
              Use the sidebar menu to access all admin features and manage your system.
            </p>
            <div className="space-y-1.5 md:space-y-2 text-xs md:text-sm text-gray-500">
              <p>📊 <strong>Dashboard</strong> - View system overview</p>
              <p>📿 <strong>Poojas</strong> - Manage pooja services</p>
              <p>📅 <strong>Bookings</strong> - Track all bookings</p>
              <p>👥 <strong>Users</strong> - Manage user accounts</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}