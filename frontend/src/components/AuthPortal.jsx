import React from 'react';

export default function AuthPortal({ 
  isRegistering, setIsRegistering, name, setName, email, setEmail, password, setPassword, handleAuthSubmit 
}) {
  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-slate-800 border border-slate-700/60 p-8 rounded-2xl shadow-xl space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-black text-white tracking-tight">
            {isRegistering ? 'Create Account' : 'Welcome Back'}
          </h2>
          <p className="text-slate-400 text-sm">
            {isRegistering ? 'Sign up to manage your schedules securely' : 'Sign in to access your protected dashboard'}
          </p>
        </div>

        <form onSubmit={handleAuthSubmit} className="space-y-4">
          {isRegistering && (
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Full Name</label>
              <input 
                type="text" placeholder="John Doe" value={name} onChange={e => setName(e.target.value)} required 
                className="w-full bg-slate-950 border border-slate-700/60 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>
          )}
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Email Address</label>
            <input 
              type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} required 
              className="w-full bg-slate-950 border border-slate-700/60 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Password</label>
            <input 
              type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} required 
              className="w-full bg-slate-950 border border-slate-700/60 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>
          <button type="submit" className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/20 transition-all active:scale-[0.99] mt-2">
            {isRegistering ? 'Sign Up' : 'Log In'}
          </button>
        </form>

        <p onClick={() => setIsRegistering(!isRegistering)} className="text-center text-indigo-400 hover:text-indigo-300 text-xs font-semibold cursor-pointer transition-colors">
          {isRegistering ? 'Already have an account? Log in' : "Don't have an account? Sign up"}
        </p>
      </div>
    </div>
  );
}