'use client';

import { useState, useEffect } from 'react';
import Sidebar from '@/components/dashboard/Sidebar';
import { supabase } from '@/lib/supabase';
import { Users, Calendar, ClipboardList, TrendingUp, Bell, ArrowUpRight, UserCog, Star, Activity, CircleCheck as CheckCircle, Clock, CircleAlert as AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type Stats = {
  totalUsers: number;
  totalDoctors: number;
  totalAppointments: number;
  pendingInquiries: number;
  completedSessions: number;
  newInquiriesToday: number;
};

type RecentInquiry = {
  id: string;
  full_name: string;
  phone: string;
  pain_category: string;
  status: string;
  created_at: string;
};

const statusColors: Record<string, string> = {
  new: 'bg-blue-100 text-blue-700',
  contacted: 'bg-yellow-100 text-yellow-700',
  converted: 'bg-green-100 text-green-700',
  closed: 'bg-slate-100 text-slate-600',
  pending: 'bg-yellow-100 text-yellow-700',
  confirmed: 'bg-blue-100 text-blue-700',
  completed: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
};

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats>({
    totalUsers: 0,
    totalDoctors: 0,
    totalAppointments: 0,
    pendingInquiries: 0,
    completedSessions: 0,
    newInquiriesToday: 0,
  });
  const [recentInquiries, setRecentInquiries] = useState<RecentInquiry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const [usersRes, doctorsRes, appointmentsRes, inquiriesRes] = await Promise.all([
        supabase.from('profiles').select('id', { count: 'exact' }).eq('role', 'user'),
        supabase.from('profiles').select('id', { count: 'exact' }).eq('role', 'doctor'),
        supabase.from('appointments').select('id, status', { count: 'exact' }),
        supabase.from('session_inquiries').select('*').order('created_at', { ascending: false }).limit(5),
      ]);

      const completed = appointmentsRes.data?.filter(a => a.status === 'completed').length || 0;
      const pending = inquiriesRes.data?.filter(i => i.status === 'new').length || 0;

      setStats({
        totalUsers: usersRes.count || 0,
        totalDoctors: doctorsRes.count || 0,
        totalAppointments: appointmentsRes.count || 0,
        pendingInquiries: pending,
        completedSessions: completed,
        newInquiriesToday: pending,
      });

      setRecentInquiries(inquiriesRes.data || []);
      setLoading(false);
    };

    fetchData();
  }, []);

  const statCards = [
    { title: 'Total Users', value: stats.totalUsers, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50', change: '+12%' },
    { title: 'Doctors', value: stats.totalDoctors, icon: UserCog, color: 'text-violet-600', bg: 'bg-violet-50', change: '+2' },
    { title: 'Total Appointments', value: stats.totalAppointments, icon: Calendar, color: 'text-orange-600', bg: 'bg-orange-50', change: '+8%' },
    { title: 'Pending Inquiries', value: stats.pendingInquiries, icon: ClipboardList, color: 'text-red-600', bg: 'bg-red-50', change: 'Action needed' },
    { title: 'Completed Sessions', value: stats.completedSessions, icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50', change: '+15%' },
    { title: 'AI Consultations', value: 0, icon: Activity, color: 'text-teal-600', bg: 'bg-teal-50', change: 'New feature' },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar role="admin" />

      <main className="flex-1 p-6 lg:p-8 lg:ml-0 ml-0">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard</h1>
              <p className="text-slate-500 text-sm mt-1">Welcome back! Here&apos;s what&apos;s happening.</p>
            </div>
            <div className="flex items-center gap-3">
              <button className="relative w-10 h-10 bg-white rounded-xl border border-slate-200 flex items-center justify-center hover:bg-slate-50">
                <Bell className="w-4 h-4 text-slate-600" />
                {stats.pendingInquiries > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-white text-xs flex items-center justify-center">
                    {stats.pendingInquiries}
                  </span>
                )}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {statCards.map((card, i) => (
              <Card key={i} className="border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className={`w-10 h-10 ${card.bg} rounded-xl flex items-center justify-center`}>
                      <card.icon className={`w-5 h-5 ${card.color}`} />
                    </div>
                    <div className="flex items-center gap-1 text-xs text-green-600 font-medium">
                      <ArrowUpRight className="w-3 h-3" />
                      {card.change}
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-slate-900 mb-1">
                    {loading ? <div className="h-7 bg-slate-100 rounded animate-pulse w-12" /> : card.value}
                  </div>
                  <p className="text-slate-500 text-sm">{card.title}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            <Card className="border-slate-100 shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-base font-semibold text-slate-900 flex items-center justify-between">
                  Recent Inquiries
                  <span className="text-xs font-normal text-orange-500 cursor-pointer">View all</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {recentInquiries.length === 0 ? (
                  <div className="text-center py-8 text-slate-400">
                    <ClipboardList className="w-10 h-10 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">No inquiries yet</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {recentInquiries.map((inq) => (
                      <div key={inq.id} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
                        <div className="w-9 h-9 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600 font-bold text-sm">
                          {inq.full_name.charAt(0)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-slate-900 truncate">{inq.full_name}</p>
                          <p className="text-xs text-slate-500">{inq.pain_category || 'No category'} · {inq.phone}</p>
                        </div>
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColors[inq.status] || 'bg-slate-100 text-slate-600'}`}>
                          {inq.status}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="border-slate-100 shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-base font-semibold text-slate-900">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: 'Add Doctor', icon: UserCog, color: 'bg-violet-50 text-violet-700 hover:bg-violet-100', href: '/dashboard/admin/doctors' },
                    { label: 'View Inquiries', icon: ClipboardList, color: 'bg-orange-50 text-orange-700 hover:bg-orange-100', href: '/dashboard/admin/inquiries' },
                    { label: 'All Appointments', icon: Calendar, color: 'bg-blue-50 text-blue-700 hover:bg-blue-100', href: '/dashboard/admin/appointments' },
                    { label: 'Manage Testimonials', icon: Star, color: 'bg-yellow-50 text-yellow-700 hover:bg-yellow-100', href: '/dashboard/admin/testimonials' },
                  ].map((action, i) => (
                    <button key={i} className={`flex flex-col items-center gap-2 p-4 rounded-xl text-sm font-medium transition-colors ${action.color}`}>
                      <action.icon className="w-5 h-5" />
                      {action.label}
                    </button>
                  ))}
                </div>

                <div className="mt-4 p-4 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold">System Health</p>
                      <p className="text-xs text-orange-100 mt-0.5">All systems operational</p>
                    </div>
                    <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                      <Activity className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="mt-3 h-1.5 bg-white/20 rounded-full overflow-hidden">
                    <div className="h-full bg-white rounded-full w-4/5" />
                  </div>
                  <p className="text-xs text-orange-100 mt-1">98% uptime</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
