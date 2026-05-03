'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Heart, LayoutDashboard, Users, Calendar, FileText,
  Settings, LogOut, Menu, X, Brain, Star, ClipboardList,
  UserCog, Activity, Bell, ChevronRight,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { cn } from '@/lib/utils';

type SidebarConfig = {
  role: 'admin' | 'doctor' | 'user';
  links: { href: string; label: string; icon: React.ElementType }[];
};

const configs: Record<string, SidebarConfig> = {
  admin: {
    role: 'admin',
    links: [
      { href: '/dashboard/admin', label: 'Overview', icon: LayoutDashboard },
      { href: '/dashboard/admin/users', label: 'Users', icon: Users },
      { href: '/dashboard/admin/doctors', label: 'Doctors', icon: UserCog },
      { href: '/dashboard/admin/appointments', label: 'Appointments', icon: Calendar },
      { href: '/dashboard/admin/inquiries', label: 'Inquiries', icon: ClipboardList },
      { href: '/dashboard/admin/testimonials', label: 'Testimonials', icon: Star },
      { href: '/dashboard/admin/reports', label: 'Reports', icon: FileText },
      { href: '/dashboard/admin/settings', label: 'Settings', icon: Settings },
    ],
  },
  doctor: {
    role: 'doctor',
    links: [
      { href: '/dashboard/doctor', label: 'Overview', icon: LayoutDashboard },
      { href: '/dashboard/doctor/appointments', label: 'Appointments', icon: Calendar },
      { href: '/dashboard/doctor/patients', label: 'Patients', icon: Users },
      { href: '/dashboard/doctor/reports', label: 'Reports', icon: FileText },
      { href: '/dashboard/doctor/schedule', label: 'Schedule', icon: Activity },
      { href: '/dashboard/doctor/settings', label: 'Settings', icon: Settings },
    ],
  },
  user: {
    role: 'user',
    links: [
      { href: '/dashboard/user', label: 'Overview', icon: LayoutDashboard },
      { href: '/dashboard/user/appointments', label: 'My Appointments', icon: Calendar },
      { href: '/dashboard/user/ai-assistant', label: 'AI Assistant', icon: Brain },
      { href: '/dashboard/user/reports', label: 'My Reports', icon: FileText },
      { href: '/dashboard/user/settings', label: 'Settings', icon: Settings },
    ],
  },
};

export default function Sidebar({ role }: { role: 'admin' | 'doctor' | 'user' }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const config = configs[role];

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push('/');
  };

  const roleBadgeColors = {
    admin: 'bg-red-100 text-red-700',
    doctor: 'bg-blue-100 text-blue-700',
    user: 'bg-green-100 text-green-700',
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="p-6 border-b border-slate-100">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
            <Heart className="w-4 h-4 text-white fill-white" />
          </div>
          <span className="font-bold text-slate-900">
            Healing<span className="text-orange-500">Monk</span>
          </span>
        </Link>
        <div className={`mt-3 inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold ${roleBadgeColors[role]}`}>
          {role.charAt(0).toUpperCase() + role.slice(1)} Dashboard
        </div>
      </div>

      <nav className="flex-1 p-4 overflow-y-auto">
        <ul className="space-y-1">
          {config.links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all',
                    isActive
                      ? 'bg-orange-500 text-white shadow-sm shadow-orange-200'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  )}
                  onClick={() => setMobileOpen(false)}
                >
                  <link.icon className="w-4 h-4 shrink-0" />
                  {link.label}
                  {isActive && <ChevronRight className="w-3 h-3 ml-auto" />}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-slate-100">
        <button
          onClick={handleSignOut}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-red-50 hover:text-red-600 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-slate-100 min-h-screen">
        <SidebarContent />
      </aside>

      <div className="lg:hidden">
        <button
          className="fixed top-4 left-4 z-50 w-10 h-10 bg-white rounded-xl shadow-md border border-slate-100 flex items-center justify-center"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        {mobileOpen && (
          <>
            <div
              className="fixed inset-0 bg-black/40 z-40"
              onClick={() => setMobileOpen(false)}
            />
            <div className="fixed left-0 top-0 h-full w-72 bg-white z-50 shadow-xl">
              <SidebarContent />
            </div>
          </>
        )}
      </div>
    </>
  );
}
