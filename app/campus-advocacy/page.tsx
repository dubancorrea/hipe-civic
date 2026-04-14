import { Landmark, Shield } from 'lucide-react';

export default function AdvocacyPage() {
  return (
    <div className="pt-32 px-8 max-w-7xl mx-auto">
      <div className="border-l-8 border-blue-600 pl-8 mb-16">
        <h1 className="text-6xl font-black uppercase italic tracking-tighter leading-none">Campus <br/> Advocacy</h1>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        <div className="space-y-6">
          <h3 className="text-4xl font-black uppercase italic text-blue-600">Student Governance</h3>
          <p className="text-gray-500 text-lg font-medium leading-relaxed">
            Partnering with SGAs to promote voter registration and election organizing. Contact BC SGA for leadership roles.
          </p>
        </div>
        <div className="bg-slate-900 p-12 rounded-[3rem] text-white">
          <Shield className="text-blue-400 mb-6" size={40} />
          <h3 className="text-3xl font-black uppercase italic mb-4">Social Change</h3>
          <p className="opacity-80 leading-relaxed">
            Advocacy for social justice activism, community care, and policy education for all students.
          </p>
        </div>
      </div>
    </div>
  );
}