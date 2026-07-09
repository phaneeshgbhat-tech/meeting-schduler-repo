import React, { useState, useEffect } from 'react';
import AuthPortal from './components/AuthPortal.jsx';
import MeetingForm from './components/MeetingForm.jsx';
import AgendaList from './components/AgendaList.jsx';

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')) || null);
  const [isRegistering, setIsRegistering] = useState(false);
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const [meetings, setMeetings] = useState([]);
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (token) fetchMeetings();
  }, [token]);

  const fetchMeetings = async () => {
    const res = await fetch('http://localhost:5000/api/meetings', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await res.json();
    if (!data.error) setMeetings(data);
  };

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    const endpoint = isRegistering ? 'register' : 'login';
    const payload = isRegistering ? { name, email, password } : { email, password };

    const res = await fetch(`http://localhost:5000/api/auth/${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();

    if (data.error) return alert(data.error);

    if (isRegistering) {
      alert('Registration complete! Please log in.');
      setIsRegistering(false);
    } else {
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      setToken(data.token);
      setUser(data.user);
    }
    setPassword('');
  };

  const handleCreateMeeting = async (e, formattedTime) => {
    const res = await fetch('http://localhost:5000/api/meetings', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ title, date, time: formattedTime, description })
    });
    const data = await res.json();
    if (!data.error) {
      setMeetings([...meetings, data]);
      setTitle(''); setDate(''); setDescription('');
    }
  };

  const handleDeleteMeeting = async (id) => {
    if (!window.confirm('Are you sure you want to delete this scheduled slot?')) return;

    const res = await fetch(`http://localhost:5000/api/meetings/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await res.json();
    
    if (!data.error) {
      setMeetings(meetings.filter(m => m._id !== id));
    } else {
      alert(data.error);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    setToken('');
    setUser(null);
  };

  if (!token) {
    return (
      <AuthPortal 
        isRegistering={isRegistering} setIsRegistering={setIsRegistering}
        name={name} setName={setName} email={email} setEmail={setEmail}
        password={password} setPassword={setPassword} handleAuthSubmit={handleAuthSubmit}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8">
      <div className="max-w-5xl mx-auto space-y-8">
        
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-slate-900 border border-slate-800 p-6 rounded-2xl gap-4 shadow-xl">
          <div>
            <h1 className="text-2xl font-black tracking-tight text-white">Meeting Scheduler</h1>
            <p className="text-slate-400 text-sm mt-0.5">Welcome back, <span className="text-indigo-400 font-bold">{user?.name}</span>!</p>
          </div>
          <button onClick={handleLogout} className="px-5 py-2.5 bg-rose-600/10 hover:bg-rose-600 border border-rose-500/20 hover:border-rose-600 text-rose-400 hover:text-white text-xs font-black rounded-xl transition-all shadow-md">
            Sign Out
          </button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          <div className="lg:col-span-2">
            <MeetingForm 
              title={title} setTitle={setTitle} date={date} setDate={setDate}
              description={description} setDescription={setDescription}
              handleCreateMeeting={handleCreateMeeting}
            />
          </div>
          <div className="lg:col-span-3">
            <AgendaList meetings={meetings} handleDeleteMeeting={handleDeleteMeeting} />
          </div>
        </div>

      </div>
    </div>
  );
}