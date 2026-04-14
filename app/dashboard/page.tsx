'use client';
import { useEffect, useState } from 'react';
import { LayoutDashboard, Calendar, Users, ClipboardCheck, PlusCircle } from 'lucide-react';

export default function Dashboard() {
  const [user, setUser] = useState<{ email: string, role: string, status: string } | null>(null);

  // Mocking the user fetch - In a real app, you'd get this from a Session/Token
  useEffect(() => {
    const savedUser = { email: "student@cuny.edu", role: "student", status: "pending" }; 
    setUser(savedUser);
  }, []);

  if (!user) return <div className="p-10 font-bold">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 p-6 hidden md:block">
        <h2 className="text-2xl font-black text-blue-600 italic mb-10">HIPE PANEL</h2>
        <nav className="space-y-4">
          <button className="flex items-center gap-3 w-full p-3 bg-blue-50 text-blue-600 rounded-xl font-bold transition">
            <LayoutDashboard size={20} /> Dashboard
          </button>
          <button className="flex items-center gap-3 w-full p-3 text-gray-500 hover:bg-gray-100 rounded-xl font-bold transition">
            <Calendar size={20} /> {user.role === 'staff' ? 'Manage Events' : 'My Events'}
          </button>
          {user.role === 'staff' && (
            <button className="flex items-center gap-3 w-full p-3 text-gray-500 hover:bg-gray-100 rounded-xl font-bold transition">
              <PlusCircle size={20} /> Create Opportunity
            </button>
          )}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-black uppercase italic">Welcome back, {user.role}</h1>
            <p className="text-gray-500 font-medium">{user.email}</p>
          </div>
          <div className={`px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest ${
            user.status === 'approved' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'
          }`}>
            Status: {user.status}
          </div>
        </header>

        {/* Dashboard Cards Based on Role */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {user.role === 'student' && <StudentView />}
          {user.role === 'staff' && <StaffView />}
          {user.role === 'external' && <ExternalView />}
        </div>
      </main>
    </div>
  );
}

// Sub-component for Students
function StudentView() {
  return (
    <>
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 col-span-2">
        <h3 className="font-black uppercase italic mb-4">Available Opportunities</h3>
        <div className="space-y-4">
          <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 flex justify-between items-center">
            <span>Food Bank Support - Brooklyn College</span>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-xs font-bold">Apply</button>
          </div>
        </div>
      </div>
      <div className="bg-blue-600 text-white p-6 rounded-2xl shadow-lg">
        <h3 className="font-black uppercase italic mb-2">My Hours</h3>
        <p className="text-4xl font-black">12.5</p>
        <p className="text-blue-200 text-sm">Verified volunteering hours</p>
      </div>
    </>
  );
}

// Sub-component for Staff
function StaffView() {
  return (
    <>
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 col-span-2">
        <h3 className="font-black uppercase italic mb-4">Manage My Postings</h3>
        <button className="w-full py-4 border-2 border-dashed border-gray-200 rounded-xl text-gray-400 font-bold hover:border-blue-400 hover:text-blue-500 transition">
          + Post New Event
        </button>
      </div>
      <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-lg">
        <h3 className="font-black uppercase italic mb-2">Applicants</h3>
        <p className="text-4xl font-black">08</p>
        <p className="opacity-60 text-sm">Students awaiting approval</p>
      </div>
    </>
  );
}

// Sub-component for External Partners
function ExternalView() {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 col-span-3 text-center py-20">
      <ClipboardCheck size={48} className="mx-auto text-blue-600 mb-4" />
      <h3 className="text-2xl font-black uppercase italic">Background Check in Progress</h3>
      <p className="text-gray-500 max-w-sm mx-auto">Once verified, you will be able to post organizational opportunities to the CUNY network.</p>
    </div>
  );
}