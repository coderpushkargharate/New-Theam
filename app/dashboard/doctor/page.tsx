'use client';

import { useState, useEffect } from 'react';
import Sidebar from '@/components/dashboard/Sidebar';
import { supabase } from '@/lib/supabase';
import { Calendar, Users, Clock, CircleCheck as CheckCircle, Star, Video, Bell, ChevronRight, ArrowUpRight, FileText, Activity } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const todaySchedule = [
  { time: '09:00 AM', patient: 'Priya Sharma', type: 'Back Pain', status: 'confirmed', duration: '45 min' },
  { time: '10:00 AM', patient: 'Raj Kumar', type: 'Knee Pain', status: 'confirmed', duration: '45 min' },
  { time: '11:30 AM', patient: 'Anita Singh', type: 'Neck Pain', status: 'pending', duration: '30 min' },
  { time: '02:00 PM', patient: 'Vikram Patel', type: 'Shoulder Pain', status: 'confirmed', duration: '45 min' },
  { time: '03:30 PM', patient: 'Meera Joshi', type: 'Lower Back', status: 'pending', duration: '45 min' },
];

const statusColors: Record<string, string> = {
  confirmed: 'bg-green-100 text-green-700',
  pending: 'bg-yellow-100 text-yellow-700',
  completed: 'bg-blue-100 text-blue-700',
  cancelled: 'bg-red-100 text-red-700',
};

export default function DoctorDashboard() {
  const [profile, setProfile] = useState<{ full_name: string; email: string } | null>(null);
  const [stats] = useState({
    todayAppointments: 5,
    totalPatients: 42,
    completedThisWeek: 18,
    avgRating: 4.9,
    pendingReports: 3,
    totalSessions: 320,
  });

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user) {
        supabase.from('profiles').select('full_name, email').eq('id', user.id).maybeSingle()
          .then(({ data }) => setProfile(data));
      }
    });
  }, []);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar role="doctor" />

      <main className="flex-1 p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                Good morning, Dr. {profile?.full_name?.split(' ')[0] || 'Doctor'}!
              </h1>
              <p className="text-slate-500 text-sm mt-1">You have {stats.todayAppointments} appointments today</p>
            </div>
            <div className="flex items-center gap-3">
              <Button size="sm" className="bg-orange-500 hover:bg-orange-600 text-white rounded-xl gap-2">
                <Video className="w-4 h-4" />
                Start Session
              </Button>
              <button className="relative w-10 h-10 bg-white rounded-xl border border-slate-200 flex items-center justify-center">
                <Bell className="w-4 h-4 text-slate-600" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-white text-xs flex items-center justify-center">3</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {[
              { title: "Today's Appointments", value: stats.todayAppointments, icon: Calendar, color: 'text-orange-600', bg: 'bg-orange-50' },
              { title: 'Total Patients', value: stats.totalPatients, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
              { title: 'Completed This Week', value: stats.completedThisWeek, icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50' },
              { title: 'Average Rating', value: `${stats.avgRating} / 5`, icon: Star, color: 'text-yellow-600', bg: 'bg-yellow-50' },
              { title: 'Pending Reports', value: stats.pendingReports, icon: FileText, color: 'text-red-600', bg: 'bg-red-50' },
              { title: 'Total Sessions', value: stats.totalSessions, icon: Activity, color: 'text-violet-600', bg: 'bg-violet-50' },
            ].map((card, i) => (
              <Card key={i} className="border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className={`w-10 h-10 ${card.bg} rounded-xl flex items-center justify-center`}>
                      <card.icon className={`w-5 h-5 ${card.color}`} />
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-green-500" />
                  </div>
                  <div className="text-2xl font-bold text-slate-900 mb-1">{card.value}</div>
                  <p className="text-slate-500 text-sm">{card.title}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2 border-slate-100 shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-base font-semibold text-slate-900 flex items-center justify-between">
                  Today&apos;s Schedule
                  <span className="text-xs font-normal text-orange-500 cursor-pointer">View full schedule</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {todaySchedule.map((appt, i) => (
                    <div key={i} className="flex items-center gap-4 p-3 bg-slate-50 rounded-xl hover:bg-white hover:shadow-sm transition-all border border-transparent hover:border-slate-100">
                      <div className="text-center min-w-[60px]">
                        <p className="text-xs font-bold text-slate-900">{appt.time.split(' ')[0]}</p>
                        <p className="text-xs text-slate-400">{appt.time.split(' ')[1]}</p>
                      </div>
                      <div className="w-px h-10 bg-slate-200" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-slate-900">{appt.patient}</p>
                        <p className="text-xs text-slate-500">{appt.type} · {appt.duration}</p>
                      </div>
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusColors[appt.status]}`}>
                        {appt.status}
                      </span>
                      <Button size="sm" variant="ghost" className="text-orange-500 hover:bg-orange-50 rounded-lg text-xs">
                        <Video className="w-3 h-3 mr-1" /> Join
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="space-y-4">
              <Card className="border-slate-100 shadow-sm">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base font-semibold text-slate-900">Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { label: 'Patient Satisfaction', value: 96, color: 'bg-green-500' },
                      { label: 'Session Completion', value: 89, color: 'bg-blue-500' },
                      { label: 'Report Submission', value: 75, color: 'bg-orange-500' },
                    ].map((metric, i) => (
                      <div key={i}>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-slate-600 font-medium">{metric.label}</span>
                          <span className="font-bold text-slate-900">{metric.value}%</span>
                        </div>
                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full ${metric.color} rounded-full transition-all`}
                            style={{ width: `${metric.value}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-slate-100 shadow-sm bg-gradient-to-br from-violet-500 to-violet-600 text-white">
                <CardContent className="p-5">
                  <Star className="w-8 h-8 text-yellow-300 fill-yellow-300 mb-3" />
                  <p className="text-2xl font-bold mb-1">{stats.avgRating}</p>
                  <p className="text-violet-100 text-sm mb-3">Average Patient Rating</p>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-4 h-4 ${i < 5 ? 'text-yellow-300 fill-yellow-300' : 'text-violet-300'}`} />
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
