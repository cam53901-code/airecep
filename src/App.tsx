import React, { useState, useEffect } from 'react';
import { Phone, Calendar, Users, MessageSquare, Plus, Clock, CheckCircle, AlertCircle, Send, Droplets, Wrench, BarChart3, ArrowUpRight, ExternalLink, LayoutDashboard } from 'lucide-react';
import { supabase } from './supabase';
import LandingPage from './LandingPage';

function App() {
  const [view, setView] = useState<'dashboard' | 'landing'>('dashboard');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [bookings, setBookings] = useState<any[]>([]);
  const [calls, setCalls] = useState<any[]>([]);
  const [customers, setCustomers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (view === 'dashboard') {
        fetchData();
    }
  }, [activeTab, view]);

  async function fetchData() {
    setLoading(true);
    try {
        if (activeTab === 'bookings' || activeTab === 'dashboard') {
            const { data } = await supabase.from('bookings').select('*, customers(*)').order('scheduled_at', { ascending: false });
            setBookings(data || []);
        }
        
        if (activeTab === 'calls' || activeTab === 'dashboard' || activeTab === 'sms') {
            const { data } = await supabase.from('call_logs').select('*').order('created_at', { ascending: false });
            setCalls(data || []);
        }

        if (activeTab === 'customers') {
            const { data } = await supabase.from('customers').select('*').order('name', { ascending: true });
            setCustomers(data || []);
        }
    } catch (e) {
        console.error(e);
    }
    setLoading(false);
  }

  if (view === 'landing') {
    return (
        <div className="relative">
            <LandingPage />
            <button 
                onClick={() => setView('dashboard')}
                className="fixed bottom-8 right-8 bg-slate-900 text-white px-6 py-3 rounded-full font-bold shadow-2xl flex items-center gap-2 hover:scale-105 transition-all z-50 border border-slate-700"
            >
                <LayoutDashboard size={20} />
                Open Dashboard
            </button>
        </div>
    );
  }

  const bookingRate = calls.length > 0 ? Math.round((bookings.length / calls.length) * 100) : 0;
  const smsSentCount = calls.filter(c => c.sms_status === 'sent').length;
  const smsRate = calls.length > 0 ? Math.round((smsSentCount / calls.length) * 100) : 0;

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex font-sans text-slate-900">
      {/* Sidebar */}
      <div className="w-72 bg-slate-950 text-white flex flex-col border-r border-slate-800">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-10">
            <div className="bg-blue-600 p-2 rounded-xl shadow-lg shadow-blue-500/20">
              <Droplets className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">Cameron's</h1>
              <p className="text-[10px] uppercase tracking-[0.2em] text-blue-400 font-semibold">Plumbing Services</p>
            </div>
          </div>

          <nav className="space-y-1">
            <TabButton icon={<BarChart3 size={20} />} label="Overview" id="dashboard" active={activeTab} onClick={setActiveTab} />
            <TabButton icon={<Calendar size={20} />} label="Bookings" id="bookings" active={activeTab} onClick={setActiveTab} />
            <TabButton icon={<MessageSquare size={20} />} label="Call History" id="calls" active={activeTab} onClick={setActiveTab} />
            <TabButton icon={<Send size={20} />} label="SMS Follow-ups" id="sms" active={activeTab} onClick={setActiveTab} />
            <TabButton icon={<Users size={20} />} label="Customer List" id="customers" active={activeTab} onClick={setActiveTab} />
          </nav>
        </div>
        
        <div className="mt-auto p-6 space-y-4">
          <button 
            onClick={() => setView('landing')}
            className="w-full flex items-center justify-between p-3 rounded-xl bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-800 transition-all border border-slate-800"
          >
            <div className="flex items-center gap-3">
                <ExternalLink size={18} className="text-blue-400" />
                <span className="text-sm font-medium">View Landing Page</span>
            </div>
          </button>

          <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-800/50">
            <p className="text-xs text-slate-400 mb-1 font-medium">System Status</p>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
              <span className="text-sm font-semibold text-slate-200">AI Receptionist Online</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <header className="h-20 bg-white border-b border-slate-200 px-8 flex justify-between items-center shrink-0">
          <div>
            <h2 className="text-2xl font-bold text-slate-800 capitalize">
                {activeTab === 'dashboard' ? 'Business Overview' : activeTab.replace('-', ' ')}
            </h2>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex -space-x-2 mr-4">
               {[1,2,3].map(i => (
                 <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-500">
                    {String.fromCharCode(64 + i)}
                 </div>
               ))}
            </div>
            <button className="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 hover:bg-blue-700 transition-all hover:shadow-lg hover:shadow-blue-500/25 active:scale-95">
              <Plus size={18} />
              New Booking
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-8 bg-slate-50/50">
          {activeTab === 'dashboard' && (
            <div className="max-w-7xl mx-auto space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard 
                  icon={<Phone className="text-blue-600" />} 
                  label="Total Inquiries" 
                  value={calls.length.toString()} 
                  change="+12.5%" 
                  color="blue"
                />
                <StatCard 
                  icon={<Calendar className="text-emerald-600" />} 
                  label="Confirmed Bookings" 
                  value={bookings.length.toString()} 
                  change="+4.2%" 
                  color="emerald"
                />
                <StatCard 
                  icon={<BarChart3 className="text-orange-600" />} 
                  label="Booking Rate" 
                  value={`${bookingRate}%`} 
                  change="+2.1%" 
                  color="orange"
                />
                <StatCard 
                  icon={<Send className="text-indigo-600" />} 
                  label="SMS Delivery" 
                  value={`${smsRate}%`} 
                  change="Stable" 
                  color="indigo"
                />
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                  <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                    <h3 className="text-lg font-bold text-slate-800">Recent Appointments</h3>
                    <button className="text-blue-600 text-sm font-semibold hover:underline">View all</button>
                  </div>
                  <div className="p-0">
                    {loading ? (
                        <div className="p-12 text-center text-slate-400">Loading...</div>
                    ) : bookings.length === 0 ? (
                        <div className="p-12 text-center">
                            <p className="text-slate-400 text-sm">No recent bookings found.</p>
                        </div>
                    ) : (
                        <div className="divide-y divide-slate-100">
                            {bookings.slice(0, 5).map(b => (
                                <div key={b.id} className="p-4 hover:bg-slate-50 transition-colors flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600">
                                            <Calendar size={20} />
                                        </div>
                                        <div>
                                            <p className="font-bold text-slate-800">{b.customers?.name || 'Unknown Customer'}</p>
                                            <p className="text-xs text-slate-500">{new Date(b.scheduled_at).toLocaleString()}</p>
                                        </div>
                                    </div>
                                    <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold uppercase tracking-wider">
                                        {b.status || 'Confirmed'}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                  </div>
                </div>

                <div className="space-y-6">
                    <div className="bg-slate-900 rounded-2xl p-6 text-white relative overflow-hidden">
                        <div className="relative z-10">
                            <h3 className="text-lg font-bold mb-2">AI Efficiency</h3>
                            <p className="text-slate-400 text-sm mb-6">Your AI receptionist is handling 94% of initial inquiries without human intervention.</p>
                            <div className="space-y-4">
                                <div>
                                    <div className="flex justify-between text-xs mb-1 font-medium">
                                        <span>Automated Booking</span>
                                        <span>82%</span>
                                    </div>
                                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                                        <div className="bg-blue-500 h-full w-[82%]"></div>
                                    </div>
                                </div>
                                <div>
                                    <div className="flex justify-between text-xs mb-1 font-medium">
                                        <span>Customer Satisfaction</span>
                                        <span>98%</span>
                                    </div>
                                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                                        <div className="bg-emerald-500 h-full w-[98%]"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <Wrench className="absolute -bottom-4 -right-4 text-slate-800 opacity-50 rotate-12" size={120} />
                    </div>

                    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                        <h3 className="text-lg font-bold text-slate-800 mb-4">SMS Engine</h3>
                        <div className="flex items-start gap-4 p-4 bg-blue-50 rounded-xl border border-blue-100">
                            <div className="bg-blue-600 p-2 rounded-lg text-white">
                                <Send size={20} />
                            </div>
                            <div>
                                <p className="text-blue-900 text-sm font-bold">Smart Follow-up Active</p>
                                <p className="text-blue-700/70 text-xs mt-1 leading-relaxed">
                                    Every call receives an immediate SMS with your booking link or a thank-you note.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'calls' && (
            <div className="max-w-4xl mx-auto space-y-6">
              {loading ? (
                  <div className="p-12 text-center text-slate-400">Loading call history...</div>
              ) : calls.length === 0 ? (
                <div className="bg-white p-12 text-center rounded-2xl border border-slate-200 text-slate-400">
                    <Phone className="mx-auto mb-4 opacity-20" size={48} />
                    No call logs available
                </div>
              ) : (
                calls.map(c => (
                  <div key={c.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow">
                    <div className="p-6 border-b border-slate-50 flex justify-between items-start">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-slate-600">
                            <Phone size={24} />
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900 text-lg">{c.caller_number}</h4>
                          <div className="flex items-center gap-2 text-sm text-slate-500">
                            <Clock size={14} />
                            <span>{new Date(c.created_at).toLocaleString()}</span>
                            <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                            <span>{c.duration}s call</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                          <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${c.sms_status === 'sent' ? 'bg-emerald-100 text-emerald-700' : 'bg-orange-100 text-orange-700'}`}>
                             SMS {c.sms_status}
                          </span>
                      </div>
                    </div>
                    <div className="p-6 bg-slate-50/50">
                        <div className="mb-4">
                            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2 block">AI Summary</span>
                            <p className="text-slate-700 text-sm leading-relaxed">{c.summary || 'No summary available'}</p>
                        </div>
                        <div className="bg-white p-4 rounded-xl border border-slate-100 italic text-slate-600 text-sm">
                            "{c.transcript}"
                        </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'sms' && (
            <div className="max-w-5xl mx-auto">
               <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200">
                        <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Recipient</th>
                        <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                        <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Message Type</th>
                        <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Time Sent</th>
                        <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {loading ? (
                            <tr><td colSpan={5} className="px-6 py-12 text-center text-slate-400">Loading data...</td></tr>
                        ) : calls.length === 0 ? (
                            <tr><td colSpan={5} className="px-6 py-12 text-center text-slate-400">No follow-up data</td></tr>
                        ) : calls.map(c => (
                            <tr key={c.id} className="hover:bg-slate-50/50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
                                            <Send size={14} />
                                        </div>
                                        <span className="font-semibold text-slate-700">{c.caller_number}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${c.sms_status === 'sent' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
                                        {c.sms_status || 'Pending'}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="text-sm text-slate-600">
                                        {c.summary?.toLowerCase().includes('book') ? 'Booking Confirmation' : 'General Follow-up'}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="text-sm text-slate-500">
                                        {c.created_at ? new Date(c.created_at).toLocaleTimeString() : '-'}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button className="text-slate-400 hover:text-blue-600 transition-colors">
                                        <ArrowUpRight size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                  </table>
               </div>
            </div>
          )}

          {(activeTab === 'bookings' || activeTab === 'customers') && (
            <div className="bg-white p-16 text-center rounded-2xl border border-slate-200">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-400">
                    {activeTab === 'bookings' ? <Calendar size={32} /> : <Users size={32} />}
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2 capitalize">{activeTab} coming soon</h3>
                <p className="text-slate-500 max-w-sm mx-auto">This module is currently being optimized for real-time synchronization.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

function TabButton({ icon, label, id, active, onClick }: { icon: React.ReactNode, label: string, id: string, active: string, onClick: (id: string) => void }) {
  return (
    <button 
      onClick={() => onClick(id)}
      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group ${active === id ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'}`}
    >
      <span className={`${active === id ? 'text-white' : 'text-slate-500 group-hover:text-blue-400'} transition-colors`}>{icon}</span>
      <span className="font-medium text-sm">{label}</span>
    </button>
  );
}

function StatCard({ icon, label, value, change, color }: { icon: React.ReactNode, label: string, value: string, change: string, color: string }) {
  const colorMap: Record<string, string> = {
    blue: 'bg-blue-50 text-blue-600',
    emerald: 'bg-emerald-50 text-emerald-600',
    orange: 'bg-orange-50 text-orange-600',
    indigo: 'bg-indigo-50 text-indigo-600',
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:border-blue-200 transition-colors">
      <div className="flex items-center justify-between mb-6">
        <div className={`p-3 rounded-xl ${colorMap[color] || 'bg-gray-50'}`}>{icon}</div>
        <div className="flex flex-col items-end">
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${change.startsWith('+') ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>
                {change}
            </span>
            <span className="text-[8px] text-slate-400 mt-0.5 uppercase tracking-wider font-bold">vs last week</span>
        </div>
      </div>
      <h3 className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">{label}</h3>
      <p className="text-3xl font-black text-slate-800 tracking-tight">{value}</p>
    </div>
  );
}

export default App;
