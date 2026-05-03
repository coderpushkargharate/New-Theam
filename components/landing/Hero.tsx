'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Star, MessageCircle, TrendingUp, Users, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';

const stats = [
  { value: '20000+', label: 'Patients Recovered' },
  { value: '10000+', label: 'Sessions Completed' },
  { value: '95%', label: 'Success Rate' },
];

export default function Hero() {
  const [count, setCount] = useState({ patients: 0, sessions: 0 });

  useEffect(() => {
    const timer = setTimeout(() => {
      setCount({ patients: 20000, sessions: 10000 });
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />
      <div
        className="absolute inset-0 opacity-80"
        style={{
          backgroundImage: `url('https://www.thehealingmonk.in/HomePage/hero1.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/70 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="text-orange-400 font-semibold text-sm uppercase tracking-wider">
                Precision Care for Pain-Free Mobility
              </p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                Healing that Aligns{' '}
                <span className="text-orange-400">Body, Mind</span>{' '}
                <span className="text-orange-400">&amp; Lifestyle</span>
              </h1>
              <p className="text-slate-300 text-lg leading-relaxed max-w-lg">
                Expert-guided care that focuses on understanding your body, reducing pain, and improving movement.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Link href="/signup">
                <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white rounded-full px-8 py-3 font-semibold shadow-lg shadow-orange-500/25 transition-all hover:scale-105">
                  Book Your Free Session &rarr;
                </Button>
              </Link>
              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white rounded-full px-6 py-3 font-semibold transition-all hover:scale-105"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp
              </a>
            </div>

            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-2xl p-4 w-fit">
              <div className="flex -space-x-2">
                {['https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=100',
                  'https://images.pexels.com/photos/5327656/pexels-photo-5327656.jpeg?auto=compress&cs=tinysrgb&w=100',
                  'https://images.pexels.com/photos/4586741/pexels-photo-4586741.jpeg?auto=compress&cs=tinysrgb&w=100',
                ].map((src, i) => (
                  <img key={i} src={src} alt="patient" className="w-9 h-9 rounded-full border-2 border-white object-cover" />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-white text-xs font-medium">4.9 Google Reviews</p>
              </div>
            </div>
          </div>

          <div className="hidden lg:block" />
        </div>

        <div className="mt-16 grid grid-cols-3 gap-8 max-w-2xl">
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-slate-400 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-slate-500 text-xs text-center max-w-2xl">
          Proven results. Track chronic pain to complete recovery.
        </p>
      </div>
    </section>
  );
}
