import React, { useState } from 'react';

export default function MeetingForm({ 
  title, setTitle, date, setDate, description, setDescription, handleCreateMeeting 
}) {
  const [timeInput, setTimeInput] = useState('');
  const [ampm, setAmpm] = useState('AM');

  const onSubmit = (e) => {
    e.preventDefault();
    if (!timeInput) return alert('Please enter a meeting time');
    handleCreateMeeting(e, `${timeInput} ${ampm}`);
    setTimeInput('');
  };

  return (
    <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl space-y-4">
      <h3 className="text-sm font-black uppercase tracking-wider text-slate-400 flex items-center">
        <span className="h-2 w-2 rounded-full bg-emerald-500 mr-2"></span>
        Book a New Session
      </h3>
      <form onSubmit={onSubmit} className="space-y-4">
        <input 
          type="text" placeholder="Meeting Agenda Title" value={title} onChange={e => setTitle(e.target.value)} required 
          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-indigo-500 text-slate-200"
        />
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <input 
            type="date" value={date} onChange={e => setDate(e.target.value)} required 
            className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-indigo-500 text-slate-300"
          />
          <input 
            type="text" placeholder="Time (e.g., 2:30)" value={timeInput} onChange={e => setTimeInput(e.target.value)} required 
            className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-indigo-500 text-slate-300"
          />
          <select 
            value={ampm} onChange={e => setAmpm(e.target.value)}
            className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-indigo-500 text-slate-300"
          >
            <option value="AM">AM</option>
            <option value="PM">PM</option>
          </select>
        </div>

        <textarea 
          placeholder="Optional notes or descriptions..." value={description} onChange={e => setDescription(e.target.value)} rows="4" 
          className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-sm focus:outline-none focus:border-indigo-500 resize-none text-slate-300"
        ></textarea>
        
        <button type="submit" className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold rounded-xl shadow-lg transition-all active:scale-[0.99]">
          Commit Schedule Slot
        </button>
      </form>
    </div>
  );
}