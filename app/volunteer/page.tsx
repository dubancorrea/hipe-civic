import { Heart, Globe } from 'lucide-react';

export default function VolunteerPage() {
  return (
    <div className="pt-40 px-8 max-w-7xl mx-auto pb-24">
      <h1 className="text-8xl font-black uppercase italic tracking-tighter text-blue-600 mb-12">Volunteerism</h1>
      
      <div className="grid md:grid-cols-2 gap-12">
        <div className="p-16 bg-slate-50 rounded-[4rem] border border-gray-100 space-y-6">
          <Heart size={64} className="text-blue-600" />
          <h2 className="text-4xl font-black uppercase italic">Community Support</h2>
          <p className="text-gray-500 text-lg font-medium leading-relaxed">
            Direct action through the Bowery Mission, Habitat for Humanity, and NYC food pantries.
          </p>
          <button className="font-black text-blue-600 border-b-4 border-blue-600 text-sm uppercase italic tracking-widest pb-1">Enter Portal →</button>
        </div>

        <div className="p-16 bg-blue-600 rounded-[4rem] text-white space-y-6 shadow-2xl">
          <Globe size={64} className="opacity-40" />
          <h2 className="text-4xl font-black uppercase italic">Service Learning</h2>
          <p className="text-blue-100 text-lg font-medium leading-relaxed">
            Experimental learning paths connecting your classroom theory to real-world community needs.
          </p>
        </div>
      </div>
    </div>
  );
}