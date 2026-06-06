'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Mail, Phone, Calendar } from 'lucide-react';
import { getApiUrl } from '@/config/api-config';

interface User {
  _id: string;
  name: string;
  email: string;
  phone: string;
  role: 'customer' | 'admin' | 'superadmin';
  isActive: boolean;
  createdAt: string;
}

const roleColors = {
  customer: 'bg-blue-100 text-blue-800',
  admin: 'bg-purple-100 text-purple-800',
  superadmin: 'bg-red-100 text-red-800',
};

export default function AdminUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterRole, setFilterRole] = useState<string>('all');

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem('token');
      const apiUrl = getApiUrl();
      const res = await fetch(`${apiUrl}/api/admin/users`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setUsers(data);
    } catch (error) {
      console.error('Failed to fetch users:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleRoleUpdate = async (userId: string, newRole: string) => {
    try {
      const token = localStorage.getItem('token');
      const apiUrl = getApiUrl();
      const res = await fetch(`${apiUrl}/api/admin/users/${userId}/role`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ role: newRole }),
      });

      if (res.ok) {
        const updated = await res.json();
        setUsers(users.map((u) => (u._id === userId ? updated : u)));
      }
    } catch (error) {
      console.error('Failed to update role:', error);
    }
  };

  const filteredUsers =
    filterRole === 'all'
      ? users
      : users.filter((u) => u.role === filterRole);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-purple-200 border-t-purple-900 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading users...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 h-full">
      {/* Header */}
      <div className="mb-6 md:mb-8">
        <h1 className="text-2xl md:text-4xl font-bold text-gray-900">Manage Users</h1>
        <p className="text-sm md:text-base text-gray-600 mt-2">View and manage all user accounts and roles</p>
      </div>

      {/* Filter Section */}
      <div className="mb-6 flex flex-col md:flex-row items-start md:items-center gap-3 md:gap-4">
        <label className="text-sm md:text-base text-gray-700 font-medium">Filter by Role:</label>
        <Select value={filterRole} onValueChange={setFilterRole}>
          <SelectTrigger className="w-full md:w-56 border-2 border-gray-200">
            <SelectValue placeholder="Filter by role" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Users</SelectItem>
            <SelectItem value="customer">Customers</SelectItem>
            <SelectItem value="admin">Admins</SelectItem>
            <SelectItem value="superadmin">Superadmins</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-3 md:space-y-4">
        {filteredUsers.length === 0 ? (
          <Card className="border-0 shadow-lg bg-white">
            <CardContent className="py-12 text-center text-gray-500">
              No users found
            </CardContent>
          </Card>
        ) : (
          filteredUsers.map((user) => (
            <Card key={user._id} className="hover:shadow-md transition">
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                  {/* Name */}
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Name</p>
                    <p className="text-lg font-semibold">{user.name}</p>
                  </div>

                  {/* Email */}
                  <div>
                    <p className="text-sm text-gray-500 mb-1 flex items-center gap-2">
                      <Mail className="w-4 h-4" /> Email
                    </p>
                    <p className="text-sm">{user.email}</p>
                  </div>

                  {/* Phone */}
                  <div>
                    <p className="text-sm text-gray-500 mb-1 flex items-center gap-2">
                      <Phone className="w-4 h-4" /> Phone
                    </p>
                    <p className="text-sm">{user.phone || 'N/A'}</p>
                  </div>

                  {/* Role */}
                  <div>
                    <p className="text-sm text-gray-500 mb-2">Role</p>
                    <Select
                      value={user.role}
                      onValueChange={(newRole) =>
                        handleRoleUpdate(user._id, newRole)
                      }
                    >
                      <SelectTrigger>
                        <Badge
                          className={
                            roleColors[user.role as keyof typeof roleColors]
                          }
                        >
                          {user.role}
                        </Badge>
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="customer">Customer</SelectItem>
                        <SelectItem value="admin">Admin</SelectItem>
                        <SelectItem value="superadmin">Superadmin</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Joined Date */}
                  <div>
                    <p className="text-sm text-gray-500 mb-1 flex items-center gap-2">
                      <Calendar className="w-4 h-4" /> Joined
                    </p>
                    <p className="text-sm">
                      {new Date(user.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t flex items-center gap-4">
                  <Badge variant={user.isActive ? 'default' : 'destructive'}>
                    {user.isActive ? 'Active' : 'Inactive'}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}