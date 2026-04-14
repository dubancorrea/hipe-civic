import Link from 'next/link';
import { Users, Lightbulb, Shield } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      {/* Hero Section */}
      <section className="pt-48 pb-20 px-8 max-w-5xl mx-auto text-center">
        <div className="space-y-2 mb-8">
          <h1 className="text-7xl font-black uppercase italic tracking-tighter leading-none">
            Civic <br />
            <span className="text-blue-600">Engagement</span>
          </h1>
          <p className="text-gray-500 font-medium text-lg max-w-2xl mx-auto">
            Empowering students with exclusive volunteer opportunities, community mentorship, and tools for civic action!!
          </p>
        </div>

        {/* REDIRECTION BUTTONS ARE HERE */}
        <div className="flex justify-center gap-4">
          <Link href="/login-registration">
            <button className="bg-cyan-200 hover:bg-cyan-300 px-8 py-2 border-2 border-black font-black uppercase italic transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-1 active:translate-y-1">
              Sign Up
            </button>
          </Link>
          
          <Link href="/login-registration">
            <button className="bg-white hover:bg-gray-100 px-8 py-2 border-2 border-black font-black uppercase italic transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-1 active:translate-y-1">
              Sign In
            </button>
          </Link>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-slate-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-8 text-center">
          <h2 className="text-4xl font-black uppercase italic mb-16 underline decoration-blue-500 underline-offset-8">Our Values</h2>
          
          <div className="grid md:grid-cols-3 gap-16">
            <div className="space-y-4">
              <Users className="mx-auto text-blue-600" size={48} />
              <h3 className="text-2xl font-black uppercase italic">Collaboration</h3>
              <p className="text-gray-500 font-medium">Working together to create a community that works together for a better civic engagement.</p>
            </div>

            <div className="space-y-4">
              <Lightbulb className="mx-auto text-blue-600" size={48} />
              <h3 className="text-2xl font-black uppercase italic">Innovation</h3>
              <p className="text-gray-500 font-medium">Encouraging new ways to make an impact.</p>
            </div>

            <div className="space-y-4">
              <Shield className="mx-auto text-blue-600" size={48} />
              <h3 className="text-2xl font-black uppercase italic">Impact</h3>
              <p className="text-gray-500 font-medium">Empowering students to make a difference.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}