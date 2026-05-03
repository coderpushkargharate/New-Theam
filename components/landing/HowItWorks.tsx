import { Brain, Users, FileText, Calendar } from 'lucide-react';

const steps = [
  {
    number: 1,
    title: 'AI-powered scanning',
    description: 'Let our AI understand the strength, weaknesses, and alignment issues in the body.',
    icon: Brain,
    color: 'from-violet-100 to-violet-50',
    iconColor: 'text-violet-500',
    iconBg: 'bg-violet-500',
  },
  {
    number: 2,
    title: '1-on-1 sessions with an Physiotherapist!',
    description: 'Scanning results from the technology are analysed deeply by the Physiotherapist.',
    icon: Users,
    color: 'from-orange-100 to-orange-50',
    iconColor: 'text-orange-500',
    iconBg: 'bg-orange-500',
  },
  {
    number: 3,
    title: 'A detailed assessment report',
    description: 'Data from technology and Physiotherapist are combined to build a customized plan.',
    icon: FileText,
    color: 'from-violet-100 to-violet-50',
    iconColor: 'text-violet-500',
    iconBg: 'bg-violet-500',
  },
  {
    number: 4,
    title: 'Starting the program',
    description: 'Built sessions to ensure user and consistent monitoring of progress.',
    icon: Calendar,
    color: 'from-orange-100 to-orange-50',
    iconColor: 'text-orange-500',
    iconBg: 'bg-orange-500',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 bg-slate-50" id="how-it-works">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
            How Online Physiotherapy Works
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto">
            A seamless process designed to get you back to pain-free living
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {steps.map((step, i) => (
            <div key={i} className="flex gap-6 p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-slate-100">
              <div className="shrink-0">
                <div className={`w-14 h-14 bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center`}>
                  <step.icon className={`w-7 h-7 ${step.iconColor}`} />
                </div>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-4xl font-bold text-slate-100">{step.number}</span>
                </div>
                <h3 className="font-bold text-slate-900 mb-2">{step.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
