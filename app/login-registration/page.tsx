'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AuthPage() {
  const router = useRouter();
  
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState('student'); 
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [organization, setOrganization] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const endpoint = isLogin ? '/api/auth/login' : '/api/auth/signup';
    const payload = isLogin 
      ? { email, password } 
      : { email, password, role, organization: role === 'external' ? organization : null };
    
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        if (isLogin) {
          router.push('/dashboard');
        } else {
          alert("Account created! Please log in.");
          setIsLogin(true);
        }
      }
    } catch (err) {
      alert("Connection failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f0f2f5] flex flex-col items-center justify-center p-4">
      {/* Brand Header */}
      <div className="mb-8 text-center max-w-md">
        <h1 className="text-5xl font-black text-[#1877f2] italic tracking-tighter mb-3">HIPE CIVIC</h1>
        <p className="text-xl font-medium text-gray-700 leading-tight">
          Join the HIPE network to lead, volunteer, and make an impact.
        </p>
      </div>

      {/* Centered Square Card */}
      <div className="bg-white p-6 rounded-xl shadow-2xl w-full max-w-[420px] border border-gray-200">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          
          {!isLogin && (
            <div className="flex bg-gray-100 p-1 rounded-lg border border-gray-200">
              {['student', 'staff', 'external'].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className={`flex-1 py-2 text-[10px] font-bold rounded-md transition-all ${
                    role === r ? 'bg-white text-[#1877f2] shadow-sm' : 'text-gray-500 hover:bg-gray-200'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          )}

          <input
            type="email"
            placeholder="Email address"
            className="w-full p-4 border border-gray-300 rounded-lg outline-none text-lg"
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-4 border border-gray-300 rounded-lg outline-none text-lg"
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="submit"
            className="w-full py-3 bg-[#1877f2] text-white text-xl font-bold rounded-lg hover:bg-[#166fe5] transition shadow-md"
          >
            {isLogin ? "Log In" : "Sign Up"}
          </button>

          <div className="text-center mt-1">
            <Link href="#" className="text-[#1877f2] text-sm hover:underline">
              Forgotten password?
            </Link>
          </div>

          <hr className="my-3" />

          <button
            type="button"
            onClick={() => setIsLogin(!isLogin)}
            className="w-fit mx-auto px-6 py-3 bg-[#42b72a] text-white font-bold rounded-lg hover:bg-[#36a420] transition shadow-md text-sm"
          >
            {isLogin ? "Create new account" : "Back to Login"}
          </button>
        </form>
      </div>

      {/* Lowercase Footer Text */}
      <p className="mt-8 text-sm text-gray-600 text-center max-w-lg font-medium">
        Connect with your community, find volunteer opportunities and civic engagement tools.
      </p>
    </div>
  );
}