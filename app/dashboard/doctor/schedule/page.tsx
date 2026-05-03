'use client';

import { useState } from 'react';
import Sidebar from '@/components/dashboard/Sidebar';
import { Calendar, Clock, Video, User, CircleCheck as CheckCircle, Circle as XCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const sampleSchedule: Record<string, { time: string; patient: string; type: string; status: string }[]> = {
  '2026-04-09': [
    { time: '09:00', patient: 'Priya Sharma', type: 'Back Pain', status: 'confirmed' },
    { time: '10:30', patient: 'Raj Kumar', type: 'Knee Pain', status: 'confirmed' },
    { time: '02:00', patient: 'Anita Singh', type: 'Neck Pain', status: 'pending' },
  ],
  '2026-04-10': [
    { time: '09:30', patient: 'Vikram Patel', type: 'Shoulder Pain', status: 'confirmed' },
    { time: '11:00', patient: 'Meera Joshi', type: 'Lower Back', status: 'confirmed' },
  ],
  '2026-04-11': [
    { time: '10:00', patient: 'Suresh Nair', type: 'Hip Pain', status: 'pending' },
  ],
};

const statusColors: Record<string, string> = {
  confirmed: 'bg-green-100 text-green-700',
  pending: 'bg-yellow-100 text-yellow-700',
  completed: 'bg-blue-100 text-blue-700',
  cancelled: 'bg-red-100 text-red-700',
};

export default function DoctorSchedulePage() {
  const today = new Date();
  const [currentDate, setCurrentDate] = useState(new Date(2026, 3, 1));
  const [selectedDate, setSelectedDate] = useState('2026-04-09');

  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();

  const prevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));

  const formatDate = (day: number) => {
    const m = String(currentDate.getMonth() + 1).padStart(2, '0');
    const d = String(day).padStart(2, '0');
    return `${currentDate.getFullYear()}-${m}-${d}`;
  };

  const selectedAppts = sampleSchedule[selectedDate] || [];

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar role="doctor" />

      <main className="flex-1 p-6 lg:p-8">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-slate-900">Schedule</h1>
            <p className="text-slate-500 text-sm mt-1">Manage your appointment calendar</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            <Card className="border-slate-100 shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center justify-between">
                  <button onClick={prevMonth} className="p-1 hover:bg-slate-100 rounded-lg">
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span>{months[currentDate.getMonth()]} {currentDate.getFullYear()}</span>
                  <button onClick={nextMonth} className="p-1 hover:bg-slate-100 rounded-lg">
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-7 mb-2">
                  {days.map(d => (
                    <div key={d} className="text-center text-xs font-medium text-slate-400 py-2">{d}</div>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-1">
                  {[...Array(firstDay)].map((_, i) => <div key={`empty-${i}`} />)}
                  {[...Array(daysInMonth)].map((_, i) => {
                    const day = i + 1;
                    const dateStr = formatDate(day);
                    const hasAppts = !!sampleSchedule[dateStr];
                    const isSelected = selectedDate === dateStr;
                    const isToday = day === today.getDate() &&
                      currentDate.getMonth() === today.getMonth() &&
                      currentDate.getFullYear() === today.getFullYear();

                    return (
                      <button
                        key={day}
                        onClick={() => setSelectedDate(dateStr)}
                        className={`relative h-10 w-full rounded-xl text-sm font-medium transition-all ${
                          isSelected
                            ? 'bg-orange-500 text-white shadow-sm'
                            : isToday
                            ? 'bg-orange-100 text-orange-700 font-bold'
                            : 'hover:bg-slate-100 text-slate-700'
                        }`}
                      >
                        {day}
                        {hasAppts && !isSelected && (
                          <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-orange-500 rounded-full" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            <Card className="border-slate-100 shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">
                  {selectedDate ? new Date(selectedDate + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }) : 'Select a date'}
                  <span className="text-xs font-normal text-slate-500 ml-2">({selectedAppts.length} appointments)</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {selectedAppts.length === 0 ? (
                  <div className="text-center py-12">
                    <Calendar className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                    <p className="text-slate-500 text-sm">No appointments on this day</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {selectedAppts.map((appt, i) => (
                      <div key={i} className="p-4 bg-slate-50 rounded-xl border border-transparent hover:border-slate-200 transition-all">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <Clock className="w-3.5 h-3.5 text-orange-500" />
                            <span className="text-sm font-bold text-slate-900">{appt.time}</span>
                          </div>
                          <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusColors[appt.status]}`}>
                            {appt.status}
                          </span>
                        </div>
                        <p className="text-sm font-semibold text-slate-900 mb-0.5">{appt.patient}</p>
                        <p className="text-xs text-slate-500 mb-3">{appt.type}</p>
                        <div className="flex gap-2">
                          <Button size="sm" className="bg-blue-500 hover:bg-blue-600 text-white rounded-xl text-xs gap-1 flex-1">
                            <Video className="w-3 h-3" /> Join Session
                          </Button>
                          {appt.status === 'pending' && (
                            <Button size="sm" variant="outline" className="rounded-xl text-xs border-green-200 text-green-600 hover:bg-green-50 gap-1 flex-1">
                              <CheckCircle className="w-3 h-3" /> Confirm
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
