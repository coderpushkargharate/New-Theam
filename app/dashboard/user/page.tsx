'use client';

import { useState, useEffect } from 'react';
import Sidebar from '@/components/dashboard/Sidebar';
import { supabase } from '@/lib/supabase';
import Link from 'next/link';
import { Calendar, Brain, FileText, Activity, Clock, Bell, ArrowRight, CircleCheck as CheckCircle, Star, Video, Heart, Plus } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const upcomingAppointments = [
  { date: 'Tomorrow', time: '10:00 AM', doctor: 'Dr. Krishnapriya', type: 'Lower Back Pain', status: 'confirmed' },
  { date: 'Dec 15', time: '03:00 PM', doctor: 'Dr. Radhika Kapila', type: 'Neck Pain Follow-up', status: 'pending' },
];

const recentActivities = [
  { text: 'AI Assessment completed', time: '2 hours ago', icon: Brain, color: 'text-violet-500 bg-violet-50' },
  { text: 'Session with Dr. Krishnapriya', time: 'Yesterday', icon: Video, color: 'text-blue-500 bg-blue-50' },
  { text: 'Pain report generated', time: '3 days ago', icon: FileText, color: 'text-orange-500 bg-orange-50' },
  { text: 'Exercise plan updated', time: '1 week ago', icon: Activity, color: 'text-green-500 bg-green-50' },
];

export default function UserDashboard() {
  const [profile, setProfile] = useState<{ full_name: string; email: string } | null>(null);
  const [painScore] = useState(3);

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
      <Sidebar role="user" />

      <main className="flex-1 p-6 lg:p-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                Hello, {profile?.full_name?.split(' ')[0] || 'there'}!
              </h1>
              <p className="text-slate-500 text-sm mt-1">Track your recovery journey</p>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/dashboard/user/appointments">
                <Button size="sm" className="bg-orange-500 hover:bg-orange-600 text-white rounded-xl gap-2">
                  <Plus className="w-4 h-4" />
                  Book Session
                </Button>
              </Link>
              <button className="relative w-10 h-10 bg-white rounded-xl border border-slate-200 flex items-center justify-center">
                <Bell className="w-4 h-4 text-slate-600" />
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <Card className="border-slate-100 shadow-sm md:col-span-2 bg-gradient-to-br from-slate-900 to-slate-800 text-white overflow-hidden relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full -translate-y-1/2 translate-x-1/2" />
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Heart className="w-4 h-4 text-orange-400 fill-orange-400" />
                  <span className="text-xs font-semibold text-orange-400 uppercase tracking-wider">Recovery Progress</span>
                </div>
                <div className="mb-6">
                  <div className="flex items-end gap-2 mb-2">
                    <span className="text-5xl font-bold text-white">72%</span>
                    <span className="text-slate-400 text-sm mb-2">overall recovery</span>
                  </div>
                  <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-orange-500 to-orange-400 rounded-full" style={{ width: '72%' }} />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: 'Pain Level', value: `${painScore}/10`, subtext: 'Down from 7' },
                    { label: 'Sessions Done', value: '8', subtext: 'This month' },
                    { label: 'Exercises', value: '24/30', subtext: 'Completed' },
                  ].map((stat, i) => (
                    <div key={i}>
                      <p className="text-xl font-bold text-white">{stat.value}</p>
                      <p className="text-xs text-slate-400">{stat.label}</p>
                      <p className="text-xs text-green-400">{stat.subtext}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="space-y-4">
              <Link href="/dashboard/user/ai-assistant" className="block">
                <Card className="border-slate-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer bg-gradient-to-br from-violet-50 to-violet-100 border-violet-200 hover:border-violet-300">
                  <CardContent className="p-5">
                    <div className="w-10 h-10 bg-violet-500 rounded-xl flex items-center justify-center mb-3">
                      <Brain className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="font-bold text-slate-900 mb-1 text-sm">AI Pain Assistant</h3>
                    <p className="text-slate-500 text-xs mb-3">Chat, voice or camera analysis</p>
                    <div className="flex items-center text-violet-600 text-xs font-medium">
                      Start now <ArrowRight className="w-3 h-3 ml-1" />
                    </div>
                  </CardContent>
                </Card>
              </Link>

              <Card className="border-slate-100 shadow-sm">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-slate-900">Today&apos;s Goal</span>
                    <span className="text-xs text-orange-500 font-semibold">3/5 done</span>
                  </div>
                  <div className="space-y-2">
                    {['Neck stretches (10 min)', 'Ice therapy', 'Posture check'].map((ex, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-600">
                        <CheckCircle className={`w-3.5 h-3.5 ${i < 2 ? 'text-green-500' : 'text-slate-300'}`} />
                        <span className={i < 2 ? 'line-through text-slate-400' : ''}>{ex}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            <Card className="border-slate-100 shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-base font-semibold text-slate-900 flex items-center justify-between">
                  Upcoming Appointments
                  <Link href="/dashboard/user/appointments" className="text-xs font-normal text-orange-500 hover:underline">
                    View all
                  </Link>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {upcomingAppointments.length === 0 ? (
                  <div className="text-center py-8">
                    <Calendar className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                    <p className="text-sm text-slate-500">No appointments scheduled</p>
                    <Link href="/dashboard/user/appointments">
                      <Button size="sm" className="mt-3 bg-orange-500 hover:bg-orange-600 text-white rounded-xl">
                        Book a Session
                      </Button>
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {upcomingAppointments.map((appt, i) => (
                      <div key={i} className="flex items-center gap-4 p-3 bg-slate-50 rounded-xl hover:bg-white transition-colors border border-transparent hover:border-slate-100">
                        <div className="w-12 h-12 bg-orange-100 rounded-xl flex flex-col items-center justify-center">
                          <Calendar className="w-4 h-4 text-orange-500 mb-0.5" />
                          <span className="text-orange-600 text-xs font-bold">{appt.date.split(' ')[0]}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-slate-900 truncate">{appt.doctor}</p>
                          <p className="text-xs text-slate-500">{appt.type}</p>
                          <div className="flex items-center gap-1 mt-0.5">
                            <Clock className="w-3 h-3 text-slate-400" />
                            <span className="text-xs text-slate-400">{appt.time}</span>
                          </div>
                        </div>
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${appt.status === 'confirmed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                          {appt.status}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="border-slate-100 shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-base font-semibold text-slate-900">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivities.map((activity, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${activity.color}`}>
                        <activity.icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-slate-900 font-medium">{activity.text}</p>
                        <p className="text-xs text-slate-400">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
