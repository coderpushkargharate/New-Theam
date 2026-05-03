import { Star, Video, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const doctors = [
  {
    name: 'Dr. Radhika Kapila',
    title: 'Physiotherapist',
    qualification: 'MPT\'s (Online)',
    experience: '7+ years of experience',
    tags: ['Back Pain', 'Knee', 'Neck Therapy'],
    img: 'https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=300',
    rating: 4.9,
    sessions: 850,
  },
  {
    name: 'Dr. Krishnapriya',
    title: 'Physiotherapist',
    qualification: 'MS in MuscleSkeletal and Rehabilitation Sciences',
    experience: '5+ years of experience',
    tags: ['Sports Injury', 'Shoulder', 'Spine'],
    img: 'https://images.pexels.com/photos/5327656/pexels-photo-5327656.jpeg?auto=compress&cs=tinysrgb&w=300',
    rating: 4.8,
    sessions: 620,
  },
  {
    name: 'Dr. Tejal Ranjandekar',
    title: 'Physiotherapist',
    qualification: 'BPT + Certified Rehabilitation',
    experience: '9+ years of experience',
    tags: ['Shoulder', 'Ankle', 'Recovery'],
    img: 'https://images.pexels.com/photos/4586741/pexels-photo-4586741.jpeg?auto=compress&cs=tinysrgb&w=300',
    rating: 4.9,
    sessions: 1100,
  },
];

const tagColors: Record<string, string> = {
  'Back Pain': 'bg-orange-100 text-orange-700',
  'Knee': 'bg-blue-100 text-blue-700',
  'Neck Therapy': 'bg-green-100 text-green-700',
  'Sports Injury': 'bg-red-100 text-red-700',
  'Shoulder': 'bg-purple-100 text-purple-700',
  'Spine': 'bg-yellow-100 text-yellow-700',
  'Ankle': 'bg-teal-100 text-teal-700',
  'Recovery': 'bg-rose-100 text-rose-700',
};

export default function DoctorsSection() {
  return (
    <section className="py-20 bg-slate-50" id="team">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
            Our Team of Experienced Physiotherapists
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto">
            Dedicated professionals committed to your pain-free journey
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {doctors.map((doc, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-slate-100"
            >
              <div className="h-52 bg-gradient-to-br from-violet-100 to-violet-50 flex items-center justify-center overflow-hidden">
                <img
                  src={doc.img}
                  alt={doc.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="p-6">
                <h3 className="font-bold text-slate-900 text-lg">{doc.name}</h3>
                <p className="text-orange-500 text-sm font-medium mb-1">{doc.title}</p>
                <p className="text-slate-500 text-xs mb-1">{doc.qualification}</p>
                <p className="text-slate-400 text-xs mb-3">{doc.experience}</p>

                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center gap-1 text-xs text-slate-600">
                    <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                    <span className="font-semibold">{doc.rating}</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-slate-600">
                    <Users className="w-3 h-3 text-slate-400" />
                    <span>{doc.sessions} sessions</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-green-600">
                    <Video className="w-3 h-3" />
                    <span>Online</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {doc.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`text-xs px-2 py-1 rounded-full font-medium ${tagColors[tag] || 'bg-slate-100 text-slate-600'}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <Button
                  variant="outline"
                  className="w-full border-orange-200 text-orange-600 hover:bg-orange-50 rounded-xl text-sm font-medium"
                >
                  Know More
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
