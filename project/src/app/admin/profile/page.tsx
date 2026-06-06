'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { getApiUrl } from '@/config/api-config';

export default function AdminProfile() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
  });

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
      });
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const token = localStorage.getItem('token');
      const apiUrl = getApiUrl();
      const res = await fetch(`${apiUrl}/api/auth/me`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        alert('Profile updated successfully!');
      }
    } catch (error) {
      console.error('Failed to update profile:', error);
      alert('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 md:p-8 h-full">
      {/* Header */}
      <div className="mb-6 md:mb-8">
        <h1 className="text-2xl md:text-4xl font-bold text-gray-900">Admin Profile</h1>
        <p className="text-sm md:text-base text-gray-600 mt-2">Manage your admin account settings</p>
      </div>

      <Card className="max-w-2xl border-0 shadow-lg">
        <CardHeader className="bg-gradient-to-r from-purple-50 to-blue-50 border-b">
          <CardTitle className="text-xl md:text-2xl">Account Information</CardTitle>
        </CardHeader>

        <CardContent className="pt-6 md:pt-8">
          <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
            {/* Role Section */}
            <div>
              <Label htmlFor="role" className="text-sm md:text-base text-gray-700 font-semibold mb-2 block">
                Admin Role
              </Label>
              <div className="p-3 md:p-4 bg-purple-50 rounded-lg border-2 border-purple-200 text-purple-900 font-bold flex items-center text-sm md:text-base">
                <span className="inline-block w-3 h-3 bg-purple-600 rounded-full mr-3"></span>
                {user && user.role
                  ? user.role.charAt(0).toUpperCase() + user.role.slice(1)
                  : 'Admin'}
              </div>
            </div>

            <div className="border-t pt-4 md:pt-6">
              <h3 className="font-semibold text-gray-900 mb-3 md:mb-4 text-sm md:text-base">Personal Information</h3>
              
              <div className="space-y-3 md:space-y-4">
                {/* Name */}
                <div>
                  <Label htmlFor="name" className="text-sm md:text-base text-gray-700 font-medium">Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="border-2 border-gray-200 mt-2"
                    placeholder="Enter your name"
                  />
                </div>

                {/* Email */}
                <div>
                  <Label htmlFor="email" className="text-sm md:text-base text-gray-700 font-medium">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    disabled
                    className="border-2 border-gray-200 mt-2 bg-gray-50 cursor-not-allowed text-sm md:text-base"
                  />
                  <p className="text-xs text-gray-500 mt-1">Email cannot be changed</p>
                </div>

                {/* Phone */}
                <div>
                  <Label htmlFor="phone" className="text-sm md:text-base text-gray-700 font-medium">Phone</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="border-2 border-gray-200 mt-2"
                    placeholder="Enter your phone number"
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex gap-3 md:gap-4 pt-4 md:pt-6 border-t">
              <Button
                type="submit"
                disabled={loading}
                className="w-full md:w-auto bg-purple-600 hover:bg-purple-700 text-white px-6 md:px-8 py-2 rounded-lg font-semibold transition-colors text-sm md:text-base"
              >
                {loading ? 'Saving...' : 'Save Changes'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}