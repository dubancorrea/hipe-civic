import React from 'react';
import { Home, Globe, Award, Landmark, ShieldCheck, UserCircle } from 'lucide-react';
import Link from 'next/link';

const NavItem = ({ icon: Icon, label, href }) => (
  <Link href={href} className="flex items-center gap-4 p-4 hover:bg-blue-50 rounded-2xl transition-all group">
    <Icon className="text-gray-400 group-hover:text-blue-600" size={24} />
    <span className="font-bold text-gray-700 group-hover:text-blue-600 uppercase tracking-tighter italic">{label}</span>
  </Link>
);

export default function Sidebar() {
  return (
    <aside className="w-72 h-screen border-r bg-white p-8 flex flex-col fixed left-0 top-0 z-50">
      <div className="text-4xl font-black text-blue-600 mb-12 px-2 italic tracking-tighter">HIPE</div>
      <nav className="space-y-4">
        <NavItem icon={Home} label="Home" href="/" />
        <NavItem icon={Globe} label="Volunteer Ops" href="/volunteer" />
        <NavItem icon={Award} label="Fellowships" href="/fellowships" />
        <NavItem icon={Landmark} label="Campus Advocacy" href="/campus-advocacy" />
        <NavItem icon={UserCircle} label="Login / Join" href="/login-registration" />
      </nav>
    </aside>
  );
}