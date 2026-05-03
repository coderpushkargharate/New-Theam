'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CircleCheck as CheckCircle, Loader as Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';

const painCategories = [
  'Neck Pain', 'Shoulder Pain', 'Lower Back Pain', 'Upper Back Pain',
  'Knee Pain', 'Hip Pain', 'Wrist/Hand Pain', 'Ankle/Foot Pain',
  'Headache/Migraine', 'Sports Injury', 'Post-Surgery Rehab', 'Other',
];

export default function BookSession() {
  const [form, setForm] = useState({
    full_name: '',
    phone: '',
    whatsapp_preferred: false,
    pain_category: '',
    agreed_to_terms: false,
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.agreed_to_terms) {
      setError('Please agree to Terms of Use and Privacy Policy');
      return;
    }
    setLoading(true);
    setError('');

    try {
      const { error: dbError } = await supabase.from('session_inquiries').insert([{
        full_name: form.full_name,
        phone: form.phone,
        whatsapp_preferred: form.whatsapp_preferred,
        pain_category: form.pain_category,
        agreed_to_terms: form.agreed_to_terms,
      }]);

      if (dbError) throw dbError;
      setSuccess(true);
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <section className="py-20 bg-white" id="book">
        <div className="max-w-md mx-auto px-4 text-center">
          <div className="bg-green-50 rounded-2xl p-10">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Session Booked!</h3>
            <p className="text-slate-600">Our team will contact you within 24 hours to confirm your free session.</p>
            <Button className="mt-6 bg-orange-500 hover:bg-orange-600 text-white rounded-full" onClick={() => setSuccess(false)}>
              Book Another Session
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-white" id="book">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">Book Your Session</h2>
          <p className="text-slate-500">Get started with a free consultation today</p>
        </div>

        <div className="max-w-md mx-auto bg-white rounded-2xl border border-slate-100 shadow-xl p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <Input
                placeholder="Full Name"
                value={form.full_name}
                onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                required
                className="h-12 rounded-xl border-slate-200 focus:border-orange-400"
              />
            </div>

            <div className="flex items-center gap-3">
              <Input
                placeholder="WhatsApp Preferred"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                required
                className="h-12 rounded-xl border-slate-200 focus:border-orange-400"
                type="tel"
              />
            </div>

            <Select onValueChange={(val) => setForm({ ...form, pain_category: val })}>
              <SelectTrigger className="h-12 rounded-xl border-slate-200">
                <SelectValue placeholder="Select Pain Category" />
              </SelectTrigger>
              <SelectContent>
                {painCategories.map((cat) => (
                  <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                className="mt-1 w-4 h-4 accent-orange-500 rounded"
                checked={form.agreed_to_terms}
                onChange={(e) => setForm({ ...form, agreed_to_terms: e.target.checked })}
              />
              <span className="text-xs text-slate-500">
                I have read and agree to HealingMonk&apos;s{' '}
                <a href="#" className="text-orange-500 underline">Terms of Use</a>{' '}
                and{' '}
                <a href="#" className="text-orange-500 underline">Privacy Policy</a>
              </span>
            </label>

            <Button
              type="submit"
              disabled={loading}
              className="w-full h-12 bg-orange-500 hover:bg-orange-600 text-white rounded-xl font-semibold text-base shadow-lg shadow-orange-100"
            >
              {loading ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" />Booking...</> : 'Book Your Session'}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
