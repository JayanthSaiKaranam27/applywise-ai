import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const STATUS_COLORS = {
  Applied: 'bg-blue-500',
  Interview: 'bg-yellow-500',
  Offer: 'bg-green-500',
  Rejected: 'bg-red-500'
};

export default function Dashboard() {
  const [applications, setApplications] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ company: '', role: '', status: 'Applied', jobUrl: '', jobDesc: '' });
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const res = await api.get('/applications');
      setApplications(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAdd = async () => {
    try {
      await api.post('/applications', form);
      setForm({ company: '', role: '', status: 'Applied', jobUrl: '', jobDesc: '' });
      setShowForm(false);
      fetchApplications();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    await api.delete(`/applications/${id}`);
    fetchApplications();
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Navbar */}
      <nav className="bg-gray-900 px-6 py-4 flex justify-between items-center border-b border-gray-800">
        <h1 className="text-xl font-bold text-blue-400">ApplyWise AI 🚀</h1>
        <div className="flex items-center gap-4">
          <span className="text-gray-400 text-sm">Hi, {user?.name}</span>
          <button onClick={handleLogout} className="text-sm text-red-400 hover:underline">Logout</button>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-8">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          {['Applied', 'Interview', 'Offer', 'Rejected'].map(status => (
            <div key={status} className="bg-gray-900 rounded-xl p-4 text-center border border-gray-800">
              <p className="text-2xl font-bold">{applications.filter(a => a.status === status).length}</p>
              <p className="text-gray-400 text-sm">{status}</p>
            </div>
          ))}
        </div>

        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">Your Applications</h2>
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-xl text-sm font-semibold transition"
          >
            + Add Application
          </button>
        </div>

        {/* Add Form */}
        {showForm && (
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 mb-6 grid grid-cols-2 gap-4">
            <input placeholder="Company" className="bg-gray-800 px-4 py-2 rounded-xl outline-none col-span-1" value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} />
            <input placeholder="Role" className="bg-gray-800 px-4 py-2 rounded-xl outline-none col-span-1" value={form.role} onChange={e => setForm({ ...form, role: e.target.value })} />
            <select className="bg-gray-800 px-4 py-2 rounded-xl outline-none" value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
              <option>Applied</option>
              <option>Interview</option>
              <option>Offer</option>
              <option>Rejected</option>
            </select>
            <input placeholder="Job URL (optional)" className="bg-gray-800 px-4 py-2 rounded-xl outline-none" value={form.jobUrl} onChange={e => setForm({ ...form, jobUrl: e.target.value })} />
            <textarea placeholder="Job Description (for AI analysis)" className="bg-gray-800 px-4 py-2 rounded-xl outline-none col-span-2 h-24 resize-none" value={form.jobDesc} onChange={e => setForm({ ...form, jobDesc: e.target.value })} />
            <button onClick={handleAdd} className="col-span-2 bg-blue-600 hover:bg-blue-700 py-2 rounded-xl font-semibold transition">Save Application</button>
          </div>
        )}

        {/* Applications List */}
        <div className="space-y-4">
          {applications.length === 0 && (
            <div className="text-center text-gray-500 py-12">No applications yet. Add your first one!</div>
          )}
          {applications.map(app => (
            <div key={app.id} className="bg-gray-900 border border-gray-800 rounded-2xl p-5 flex justify-between items-center">
              <div>
                <h3 className="font-semibold text-lg">{app.company}</h3>
                <p className="text-gray-400 text-sm">{app.role}</p>
                <p className="text-gray-500 text-xs mt-1">{new Date(app.appliedDate).toLocaleDateString()}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className={`${STATUS_COLORS[app.status]} text-xs px-3 py-1 rounded-full font-medium`}>{app.status}</span>
                <button onClick={() => handleDelete(app.id)} className="text-red-400 hover:text-red-300 text-sm">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}