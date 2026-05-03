import Link from 'next/link';
import { Heart, Mail, Phone, MapPin, Facebook, Instagram, Youtube } from 'lucide-react';

const quickLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Doctors', href: '#team' },
  { label: 'Our Team', href: '#team' },
  { label: 'How It Works', href: '#how-it-works' },
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
                <Heart className="w-4 h-4 text-white fill-white" />
              </div>
              <span className="text-xl font-bold">
                Healing<span className="text-orange-400">Monk</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-sm">
              Expert online physiotherapy for a pain-free life. Precision care that focuses on your body, mind, and lifestyle.
            </p>
            <div className="flex gap-3">
              {[Facebook, Instagram, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-orange-500 transition-colors">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-slate-400 text-sm hover:text-orange-400 transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <Link href="/signin" className="text-slate-400 text-sm hover:text-orange-400 transition-colors">
                  Sign In
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-5">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-slate-400 text-sm">
                <Mail className="w-4 h-4 text-orange-400 shrink-0" />
                healingmonk.notify@gmail.com
              </li>
              <li className="flex items-center gap-3 text-slate-400 text-sm">
                <Phone className="w-4 h-4 text-orange-400 shrink-0" />
                +91 99999 99999
              </li>
              <li className="flex items-start gap-3 text-slate-400 text-sm">
                <MapPin className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                Online consultations available across India
              </li>
            </ul>

            <div className="mt-6">
              <h5 className="text-sm font-medium text-slate-300 mb-3">Download App</h5>
              <div className="flex flex-col gap-2">
                <div className="h-9 bg-slate-800 rounded-lg flex items-center justify-center text-xs text-slate-400 hover:bg-slate-700 cursor-pointer transition-colors">
                  App Store
                </div>
                <div className="h-9 bg-slate-800 rounded-lg flex items-center justify-center text-xs text-slate-400 hover:bg-slate-700 cursor-pointer transition-colors">
                  Google Play
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} HealingMonk. All rights reserved.
          </p>
          <div className="flex gap-5">
            <a href="#" className="text-slate-500 text-sm hover:text-orange-400 transition-colors">Privacy Policy</a>
            <a href="#" className="text-slate-500 text-sm hover:text-orange-400 transition-colors">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
