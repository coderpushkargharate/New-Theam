import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Sidebar from '@/components/dashboard/Sidebar';
import { Brain, MessageSquare, Mic, Camera, ArrowRight } from 'lucide-react';

export default function UserAIAssistantPage() {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar role="user" />
      <main className="flex-1 p-6 lg:p-8 flex items-center justify-center">
        <div className="max-w-2xl w-full text-center">
          <div className="w-20 h-20 bg-violet-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Brain className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-3">AI Pain Assistant</h1>
          <p className="text-slate-500 text-lg mb-8 max-w-lg mx-auto">
            Get instant pain analysis through chat, voice, or posture camera. Our AI will ask follow-up questions and generate a detailed report.
          </p>

          <div className="grid grid-cols-3 gap-4 mb-8">
            {[
              { icon: MessageSquare, label: 'Chat Mode', desc: 'Type your symptoms', color: 'bg-orange-50 border-orange-200' },
              { icon: Mic, label: 'Voice Mode', desc: 'Speak naturally', color: 'bg-blue-50 border-blue-200' },
              { icon: Camera, label: 'Camera Mode', desc: 'Posture analysis', color: 'bg-green-50 border-green-200' },
            ].map(({ icon: Icon, label, desc, color }, i) => (
              <div key={i} className={`p-4 rounded-xl border ${color}`}>
                <Icon className="w-6 h-6 mx-auto mb-2 text-slate-700" />
                <p className="font-semibold text-slate-900 text-sm">{label}</p>
                <p className="text-xs text-slate-500 mt-1">{desc}</p>
              </div>
            ))}
          </div>

          <Link href="/ai-assistant">
            <Button className="bg-orange-500 hover:bg-orange-600 text-white rounded-full px-10 py-3 text-base font-semibold shadow-lg shadow-orange-100 hover:scale-105 transition-all gap-2">
              Launch AI Assistant <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </main>
    </div>
  );
}
