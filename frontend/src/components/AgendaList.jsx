import React from 'react';

export default function AgendaList({ meetings, handleDeleteMeeting }) {
  return (
    <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl space-y-4">
      <h3 className="text-sm font-black uppercase tracking-wider text-slate-400 flex items-center">
        <span className="h-2 w-2 rounded-full bg-indigo-500 mr-2"></span>
        Your Protected Agenda List
      </h3>
      
      {meetings.length === 0 ? (
        <div className="border border-dashed border-slate-800 rounded-xl p-12 text-center text-slate-500 text-sm italic">
          No meetings booked for this account yet.
        </div>
      ) : (
        <div className="space-y-3 max-h-[480px] overflow-y-auto pr-1">
          {meetings.map((m) => (
            <div key={m._id} className="p-4 bg-slate-950/60 border border-slate-800 hover:border-slate-700/70 rounded-xl transition-all flex justify-between items-start gap-4">
              <div className="space-y-2 flex-1">
                <h4 className="font-bold text-slate-100 text-sm">📌 {m.title}</h4>
                <p className="text-xs text-indigo-400 font-mono font-bold flex items-center gap-1.5">
                  <span>📅 {m.date}</span>
                  <span className="text-slate-600">|</span>
                  <span>⏱️ {m.time}</span>
                </p>
                {m.description && (
                  <p className="text-xs text-slate-400 leading-relaxed pt-1 border-t border-slate-900">{m.description}</p>
                )}
              </div>
              <button 
                onClick={() => handleDeleteMeeting(m._id)}
                className="px-2.5 py-1.5 text-rose-500 hover:text-white bg-rose-500/10 hover:bg-rose-600 border border-rose-500/10 rounded-lg transition-all text-xs font-black"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}