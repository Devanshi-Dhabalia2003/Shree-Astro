'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import {
  BarChart3,
  Package,
  Calendar,
  Users,
  LogOut,
  Settings,
  Menu,
  X,
} from 'lucide-react';

export default function AdminSidebar() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Redirect if not admin
  if (!user || !['admin', 'superadmin'].includes(user.role)) {
    return null;
  }

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const NavLinks = () => (
    <>
      <div className="text-xs font-semibold text-slate-400 px-3 py-2 uppercase tracking-wider">Main Menu</div>
      
      <Link href="/admin/dashboard" onClick={() => setIsMobileMenuOpen(false)}>
        <Button
          variant="ghost"
          className="w-full justify-start text-slate-200 hover:bg-slate-700/50 hover:text-white rounded-lg transition-all duration-200 font-medium"
        >
          <BarChart3 className="w-5 h-5 mr-3" />
          Dashboard
        </Button>
      </Link>

      <Link href="/admin/poojas" onClick={() => setIsMobileMenuOpen(false)}>
        <Button
          variant="ghost"
          className="w-full justify-start text-slate-200 hover:bg-slate-700/50 hover:text-white rounded-lg transition-all duration-200 font-medium"
        >
          <Package className="w-5 h-5 mr-3" />
          Poojas
        </Button>
      </Link>

      <Link href="/admin/bookings" onClick={() => setIsMobileMenuOpen(false)}>
        <Button
          variant="ghost"
          className="w-full justify-start text-slate-200 hover:bg-slate-700/50 hover:text-white rounded-lg transition-all duration-200 font-medium"
        >
          <Calendar className="w-5 h-5 mr-3" />
          Bookings
        </Button>
      </Link>

      <Link href="/admin/users" onClick={() => setIsMobileMenuOpen(false)}>
        <Button
          variant="ghost"
          className="w-full justify-start text-slate-200 hover:bg-slate-700/50 hover:text-white rounded-lg transition-all duration-200 font-medium"
        >
          <Users className="w-5 h-5 mr-3" />
          Users
        </Button>
      </Link>

      <div className="my-4 border-t border-slate-700"></div>

      <div className="text-xs font-semibold text-slate-400 px-3 py-2 uppercase tracking-wider">Settings</div>

      <Link href="/admin/profile" onClick={() => setIsMobileMenuOpen(false)}>
        <Button
          variant="ghost"
          className="w-full justify-start text-slate-200 hover:bg-slate-700/50 hover:text-white rounded-lg transition-all duration-200 font-medium"
        >
          <Settings className="w-5 h-5 mr-3" />
          Profile
        </Button>
      </Link>
    </>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-72 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white h-screen sticky top-0 overflow-y-auto shadow-2xl border-r border-slate-700 flex-col">
        {/* Logo Section */}
        <div className="p-6 border-b border-slate-700 bg-gradient-to-r from-slate-900 to-slate-800">
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center font-bold text-white">
              SA
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Shree Astro</h1>
              <p className="text-xs text-slate-400 font-medium">Admin Dashboard</p>
            </div>
          </div>
        </div>

        {/* Admin Info Card */}
        <div className="px-4 py-4 bg-slate-700/30 border-b border-slate-700">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-white font-bold text-sm">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-white truncate">{user?.name || 'Admin'}</p>
              <p className="text-xs text-slate-400 truncate">{user?.email}</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto">
          <NavLinks />
        </nav>

        {/* Logout Button */}
        <div className="p-4 border-t border-slate-700 bg-slate-700/20">
          <Button
            onClick={handleLogout}
            className="w-full justify-start bg-red-600/80 hover:bg-red-700 text-white rounded-lg transition-all duration-200 font-medium"
          >
            <LogOut className="w-5 h-5 mr-3" />
            Logout
          </Button>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-gradient-to-r from-slate-900 to-slate-800 text-white shadow-lg border-b border-slate-700 z-40 flex items-center justify-between px-4">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center font-bold text-white text-xs">
            SA
          </div>
          <h1 className="text-lg font-bold">Shree Astro</h1>
        </div>
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
        >
          {isMobileMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Sidebar */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-30 bg-black/50" onClick={() => setIsMobileMenuOpen(false)}>
          <aside className="fixed left-0 top-16 bottom-0 w-64 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white shadow-2xl border-r border-slate-700 overflow-y-auto">
            {/* Admin Info Card */}
            <div className="px-4 py-4 bg-slate-700/30 border-b border-slate-700">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-white truncate">{user?.name || 'Admin'}</p>
                  <p className="text-xs text-slate-400 truncate">{user?.email}</p>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <nav className="px-3 py-6 space-y-1">
              <NavLinks />
            </nav>

            {/* Logout Button */}
            <div className="p-4 border-t border-slate-700 bg-slate-700/20">
              <Button
                onClick={handleLogout}
                className="w-full justify-start bg-red-600/80 hover:bg-red-700 text-white rounded-lg transition-all duration-200 font-medium"
              >
                <LogOut className="w-5 h-5 mr-3" />
                Logout
              </Button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}