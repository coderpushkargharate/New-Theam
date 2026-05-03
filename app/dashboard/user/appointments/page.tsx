'use client';

import { useState, useEffect } from 'react';
import Sidebar from '@/components/dashboard/Sidebar';
import { supabase } from '@/lib/supabase';
import { Calendar, Clock, Video, User, Plus, Loader as Loader2, CircleCheck as CheckCircle, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const timeSlots = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM',
];

const doctors = [
  { id: 'd1', name: 'Dr. Radhika Kapila', specialization: 'Back & Neck Specialist', sessions: 850, rating: 4.9 },
  { id: 'd2', name: 'Dr. Krishnapriya', specialization: 'Sports & Rehabilitation', sessions: 620, rating: 4.8 },
  { id: 'd3', name: 'Dr. Tejal Ranjandekar', specialization: 'Joint & Mobility Expert', sessions: 1100, rating: 4.9 },
];

const painAreas = ['Neck Pain', 'Shoulder Pain', 'Lower Back Pain', 'Upper Back Pain', 'Knee Pain', 'Hip Pain', 'Wrist Pain', 'Ankle Pain', 'Other'];

export default function UserAppointmentsPage() {
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [selectedPain, setSelectedPain] = useState('');
  const [notes, setNotes] = useState('');
  const [appointments, setAppointments] = useState<any[]>([]);

  useEffect(() => {
    const fetchAppointments = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data } = await supabase
          .from('appointments')
          .select('*')
          .eq('patient_id', user.id)
          .order('appointment_date', { ascending: true });
        setAppointments(data || []);
      }
    };
    fetchAppointments();
  }, [success]);

  const handleBook = async () => {
    if (!selectedDate || !selectedTime || !selectedDoctor || !selectedPain) return;
    setLoading(true);

    const { data: { user } } = await supabase.auth.getUser();
    const { data: profile } = await supabase.from('profiles').select('full_name, phone, email').eq('id', user?.id || '').maybeSingle();
    const doctor = doctors.find(d => d.id === selectedDoctor);

    const { error } = await supabase.from('appointments').insert([{
      patient_id: user?.id,
      appointment_date: selectedDate,
      appointment_time: selectedTime,
      pain_area: selectedPain,
      notes,
      status: 'pending',
      patient_name: profile?.full_name || '',
      patient_phone: profile?.phone || '',
      patient_email: profile?.email || user?.email || '',
      session_type: 'online',
    }]);

    if (!error) {
      setSuccess(true);
      setShowForm(false);
      setTimeout(() => setSuccess(false), 3000);
    }
    setLoading(false);
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar role="user" />

      <main className="flex-1 p-6 lg:p-8">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">My Appointments</h1>
              <p className="text-slate-500 text-sm mt-1">Schedule and manage your physiotherapy sessions</p>
            </div>
            <Button
              onClick={() => setShowForm(!showForm)}
              className="bg-orange-500 hover:bg-orange-600 text-white rounded-xl gap-2"
            >
              <Plus className="w-4 h-4" />
              Book Session
            </Button>
          </div>

          {success && (
            <div className="mb-6 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl flex items-center gap-2">
              <CheckCircle className="w-4 h-4" />
              Appointment booked successfully! We will confirm it shortly.
            </div>
          )}

          {showForm && (
            <Card className="border-slate-100 shadow-sm mb-8">
              <CardHeader>
                <CardTitle className="text-base flex items-center justify-between">
                  Book a New Session
                  <button onClick={() => setShowForm(false)} className="text-slate-400 hover:text-slate-600">
                    <X className="w-4 h-4" />
                  </button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">Select Doctor</label>
                      <Select onValueChange={setSelectedDoctor}>
                        <SelectTrigger className="h-11 rounded-xl">
                          <SelectValue placeholder="Choose a physiotherapist" />
                        </SelectTrigger>
                        <SelectContent>
                          {doctors.map(doc => (
                            <SelectItem key={doc.id} value={doc.id}>
                              {doc.name} - {doc.specialization}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">Pain Area</label>
                      <Select onValueChange={setSelectedPain}>
                        <SelectTrigger className="h-11 rounded-xl">
                          <SelectValue placeholder="Select pain area" />
                        </SelectTrigger>
                        <SelectContent>
                          {painAreas.map(area => (
                            <SelectItem key={area} value={area}>{area}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">Notes (Optional)</label>
                      <Input
                        placeholder="Describe your symptoms briefly..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="h-11 rounded-xl"
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">Date</label>
                      <Input
                        type="date"
                        min={today}
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        className="h-11 rounded-xl"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">Time Slot</label>
                      <div className="grid grid-cols-3 gap-2">
                        {timeSlots.map(slot => (
                          <button
                            key={slot}
                            onClick={() => setSelectedTime(slot)}
                            className={`text-xs py-2 px-3 rounded-xl border font-medium transition-all ${
                              selectedTime === slot
                                ? 'bg-orange-500 text-white border-orange-500'
                                : 'bg-white text-slate-600 border-slate-200 hover:border-orange-200 hover:text-orange-500'
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex justify-end gap-3">
                  <Button variant="outline" onClick={() => setShowForm(false)} className="rounded-xl">Cancel</Button>
                  <Button
                    onClick={handleBook}
                    disabled={loading || !selectedDate || !selectedTime || !selectedDoctor || !selectedPain}
                    className="bg-orange-500 hover:bg-orange-600 text-white rounded-xl gap-2"
                  >
                    {loading ? <><Loader2 className="w-4 h-4 animate-spin" />Booking...</> : <><Calendar className="w-4 h-4" />Confirm Booking</>}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          <Card className="border-slate-100 shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Your Appointments</CardTitle>
            </CardHeader>
            <CardContent>
              {appointments.length === 0 ? (
                <div className="text-center py-12">
                  <Calendar className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <h3 className="font-semibold text-slate-900 mb-1">No appointments yet</h3>
                  <p className="text-slate-500 text-sm mb-4">Book your first session to get started</p>
                  <Button onClick={() => setShowForm(true)} className="bg-orange-500 hover:bg-orange-600 text-white rounded-xl">
                    Book a Session
                  </Button>
                </div>
              ) : (
                <div className="space-y-3">
                  {appointments.map((appt) => (
                    <div key={appt.id} className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl border border-transparent hover:border-slate-200 transition-all">
                      <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-orange-500" />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-slate-900 text-sm">{appt.pain_area}</p>
                        <div className="flex items-center gap-3 mt-0.5">
                          <span className="text-xs text-slate-500 flex items-center gap-1">
                            <Calendar className="w-3 h-3" /> {appt.appointment_date}
                          </span>
                          <span className="text-xs text-slate-500 flex items-center gap-1">
                            <Clock className="w-3 h-3" /> {appt.appointment_time}
                          </span>
                          <span className="text-xs text-slate-500 flex items-center gap-1">
                            <Video className="w-3 h-3" /> {appt.session_type}
                          </span>
                        </div>
                      </div>
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                        appt.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                        appt.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                        appt.status === 'completed' ? 'bg-blue-100 text-blue-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {appt.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
