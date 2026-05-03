import Link from 'next/link';
import { Brain, Mic, Camera, MessageSquare, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

const features = [
  { icon: MessageSquare, label: 'Chat Mode', desc: 'Describe your pain in detail via text conversation' },
  { icon: Mic, label: 'Voice Mode', desc: 'Speak naturally about your symptoms and get instant analysis' },
  { icon: Camera, label: 'Posture Analysis', desc: 'AI guides you through postures to diagnose your condition' },
];

const painAreas = [
  'Neck', 'Lower Back', 'Wrist', 'Hand', 'Knee', 'Ankle',
];

export default function AIPainSection() {
  return (
    <section className="py-20 bg-white" id="ai-assistant">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-violet-50 text-violet-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-6 border border-violet-100">
              <Sparkles className="w-3 h-3" />
              AI Powered
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Get direct answers on your{' '}
              <span className="text-orange-500">Chronic Pain</span>
            </h2>
            <p className="text-slate-500 text-lg mb-8 leading-relaxed">
              HealingMonk&apos;s AI-powered assistant is designed to provide medical information and support instantly. Chat, speak, or use our posture camera to get a comprehensive pain report.
            </p>

            <div className="space-y-4 mb-8">
              {features.map((f, i) => (
                <div key={i} className="flex items-start gap-4 p-4 bg-slate-50 rounded-xl hover:bg-violet-50 transition-colors cursor-pointer group">
                  <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-orange-500 transition-colors">
                    <f.icon className="w-5 h-5 text-orange-500 group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 text-sm">{f.label}</h4>
                    <p className="text-slate-500 text-xs mt-0.5">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <Link href="/ai-assistant">
              <Button className="bg-orange-500 hover:bg-orange-600 text-white rounded-full px-8 py-3 font-semibold shadow-lg shadow-orange-100 hover:scale-105 transition-all">
                Ask a Question <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">
              From Aches to Chronic Pain
            </h3>
            <p className="text-orange-500 font-semibold text-lg mb-8">We&apos;ve Got You Covered</p>

            <div className="grid grid-cols-2 gap-4">
              {painAreas.map((area, i) => (
                <Link key={i} href={`/ai-assistant?pain=${area.toLowerCase()}`}>
                  <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl hover:bg-violet-50 hover:border-violet-200 border border-transparent transition-all cursor-pointer group">
                    <div className="w-8 h-8 bg-violet-100 rounded-lg flex items-center justify-center group-hover:bg-violet-500 transition-colors">
                      <Brain className="w-4 h-4 text-violet-500 group-hover:text-white transition-colors" />
                    </div>
                    <span className="font-medium text-slate-700 text-sm group-hover:text-violet-700 transition-colors">{area}</span>
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-8 bg-gradient-to-br from-violet-50 to-orange-50 rounded-2xl p-6 border border-violet-100">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-violet-500 rounded-xl flex items-center justify-center">
                  <Brain className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">AI Pain Diagnostics</h4>
                  <p className="text-slate-500 text-xs">Powered by advanced medical AI</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="h-2 bg-violet-200 rounded-full overflow-hidden">
                  <div className="h-full bg-violet-500 rounded-full w-3/4 animate-pulse" />
                </div>
                <div className="h-2 bg-orange-200 rounded-full overflow-hidden">
                  <div className="h-full bg-orange-500 rounded-full w-1/2 animate-pulse" style={{ animationDelay: '0.2s' }} />
                </div>
                <div className="h-2 bg-green-200 rounded-full overflow-hidden">
                  <div className="h-full bg-green-500 rounded-full w-5/6 animate-pulse" style={{ animationDelay: '0.4s' }} />
                </div>
              </div>
              <p className="text-xs text-slate-500 mt-3">Analyzing pain patterns in real-time...</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
