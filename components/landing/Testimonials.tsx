'use client';

import { useState, useEffect } from 'react';
import { Star, Quote } from 'lucide-react';
import { supabase, Testimonial } from '@/lib/supabase';

const fallbackTestimonials = [
  { id: '1', user_name: 'Raj Davidson', rating: 5, review: 'I have been using their platform for over two years to help manage my chronic back pain and the results have been very encouraging.', pain_treated: 'Back Pain', is_featured: true, is_approved: true, created_at: '', user_id: '' },
  { id: '2', user_name: 'Katja Kowalski', rating: 5, review: 'I suggest the online room for anyone who requires physiotherapy treatment. Dr. Krishnapriya was incredibly professional and very encouraging.', pain_treated: 'Knee Pain', is_featured: true, is_approved: true, created_at: '', user_id: '' },
  { id: '3', user_name: 'Priyanka Shah', rating: 5, review: 'My experience with HealingMonk has been exceptional. Dr. Krishnapriya really understood my condition and the exercises were perfect.', pain_treated: 'Neck Pain', is_featured: true, is_approved: true, created_at: '', user_id: '' },
  { id: '4', user_name: 'Rajkumar Rao', rating: 5, review: 'I cannot recommend them enough! I met Dr. Sejal after I was completely bedridden. With their compassionate approach, I recovered completely.', pain_treated: 'Lower Back', is_featured: true, is_approved: true, created_at: '', user_id: '' },
];

const avatarColors = ['bg-orange-100 text-orange-700', 'bg-blue-100 text-blue-700', 'bg-green-100 text-green-700', 'bg-violet-100 text-violet-700'];

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>(fallbackTestimonials);

  useEffect(() => {
    supabase
      .from('testimonials')
      .select('*')
      .eq('is_approved', true)
      .order('created_at', { ascending: false })
      .limit(4)
      .then(({ data }) => {
        if (data && data.length > 0) setTestimonials(data);
      });
  }, []);

  return (
    <section className="py-20 bg-white" id="testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
            Success Stories <span className="text-orange-500">From Our Users</span>
          </h2>
          <p className="text-slate-500">Real results from real patients</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={t.id}
              className="bg-slate-50 rounded-2xl p-6 hover:bg-white hover:shadow-lg transition-all duration-300 border border-transparent hover:border-slate-100"
            >
              <div className="flex items-center gap-1 mb-3">
                {[...Array(t.rating)].map((_, j) => (
                  <Star key={j} className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>

              <Quote className="w-5 h-5 text-slate-300 mb-2" />

              <p className="text-slate-600 text-sm leading-relaxed mb-4 line-clamp-4">{t.review}</p>

              <div className="flex items-center gap-3 pt-3 border-t border-slate-200">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${avatarColors[i % 4]}`}>
                  {t.user_name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">{t.user_name}</p>
                  {t.pain_treated && <p className="text-xs text-slate-400">{t.pain_treated}</p>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
