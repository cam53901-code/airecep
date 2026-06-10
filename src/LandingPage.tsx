import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageSquare, Calendar, CheckCircle, ArrowRight, Shield, Clock, BarChart } from 'lucide-react';

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      {/* Navigation */}
      <nav className="flex justify-between items-center px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-1.5 rounded-lg">
            <Phone className="text-white" size={20} />
          </div>
          <span className="text-xl font-bold tracking-tight">Cameron's AI</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <a href="#features" className="hover:text-blue-600 transition-colors">Features</a>
          <a href="#how-it-works" className="hover:text-blue-600 transition-colors">How it Works</a>
          <a href="#pricing" className="hover:text-blue-600 transition-colors">Pricing</a>
        </div>
        <Link to="/dashboard" className="bg-slate-900 text-white px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-slate-800 transition-all">
          Dashboard
        </Link>
      </nav>

      {/* Hero Section */}
      <section className="px-8 pt-20 pb-32 max-w-7xl mx-auto text-center md:text-left md:flex items-center gap-16">
        <div className="md:w-1/2">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            Built for Local Service Businesses
          </div>
          <h1 className="text-5xl md:text-6xl font-black tracking-tight text-slate-900 mb-6 leading-[1.1]">
            Never Miss a <span className="text-blue-600">Plumbing Lead</span> Again.
          </h1>
          <p className="text-lg text-slate-600 mb-10 leading-relaxed max-w-xl">
            Our AI receptionist answers your calls 24/7, books appointments directly into your calendar, and sends instant SMS follow-ups. Focus on the job, we'll handle the phone.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/25 hover:-translate-y-1">
              Start Free Trial <ArrowRight size={20} />
            </button>
            <button className="bg-white text-slate-900 border-2 border-slate-200 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all">
              Book a Demo
            </button>
          </div>
          <div className="mt-10 flex items-center gap-6 justify-center md:justify-start">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-500">
                  {String.fromCharCode(64 + i)}
                </div>
              ))}
            </div>
            <p className="text-sm text-slate-500 font-medium">Trusted by 50+ local plumbers</p>
          </div>
        </div>
        <div className="hidden md:block md:w-1/2 relative">
          <div className="absolute -inset-4 bg-blue-100 rounded-[2rem] -rotate-2"></div>
          <div className="relative bg-slate-900 rounded-[2rem] p-8 shadow-2xl border border-slate-800">
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <div className="text-slate-500 text-xs font-mono">receptionist-v1.log</div>
            </div>
            <div className="space-y-4 font-mono text-sm">
                <div className="flex gap-3">
                    <span className="text-blue-400">[22:14:05]</span>
                    <span className="text-emerald-400">Incoming call:</span>
                    <span className="text-slate-300">(555) 0123</span>
                </div>
                <div className="flex gap-3">
                    <span className="text-blue-400">[22:14:10]</span>
                    <span className="text-indigo-400">AI:</span>
                    <span className="text-slate-400">"Hi, this is Cameron's Plumbing AI. How can I help?"</span>
                </div>
                <div className="flex gap-3">
                    <span className="text-blue-400">[22:15:22]</span>
                    <span className="text-emerald-400">Success:</span>
                    <span className="text-slate-300">Appointment booked for Wed @ 10am</span>
                </div>
                <div className="flex gap-3">
                    <span className="text-blue-400">[22:15:25]</span>
                    <span className="text-orange-400">SMS Sent:</span>
                    <span className="text-slate-400">"Confirmation sent to caller."</span>
                </div>
                <div className="pt-4 border-t border-slate-800">
                    <div className="flex justify-between items-center text-xs text-slate-500 uppercase tracking-widest font-bold mb-2">
                        <span>Lead Status</span>
                        <span>Captured</span>
                    </div>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div className="bg-blue-500 h-full w-full"></div>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-slate-50">
        <div className="px-8 max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Everything You Need to Scale</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Stop losing thousands in missed calls. Our AI agent works while you sleep, ensuring every inquiry is a booked job.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Clock className="text-blue-600" />} 
              title="24/7 Availability" 
              desc="Nights, weekends, and holidays. Your business never closes, and you never miss an emergency call."
            />
            <FeatureCard 
              icon={<MessageSquare className="text-emerald-600" />} 
              title="Automated SMS" 
              desc="Instant follow-ups keep leads engaged. If they don't book on the call, they get a text with your link."
            />
            <FeatureCard 
              icon={<Calendar className="text-indigo-600" />} 
              title="Direct Booking" 
              desc="Syncs with your existing calendar. No double-booking, no back-and-forth emails. Just new jobs."
            />
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 px-8 max-w-7xl mx-auto">
        <div className="bg-slate-950 rounded-[3rem] p-12 md:p-20 text-white overflow-hidden relative">
          <div className="relative z-10 md:flex items-center gap-16">
            <div className="md:w-1/2">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Built by Plumbers, <br /> For Plumbers.</h2>
                <p className="text-slate-400 mb-8 leading-relaxed">
                    We know the trade. When you're under a sink or on a roof, the last thing you should worry about is answering the phone. Cameron's AI was built to solve the #1 problem in home services: missed opportunities.
                </p>
                <div className="space-y-4">
                    <div className="flex items-center gap-3">
                        <CheckCircle className="text-blue-500" size={20} />
                        <span className="font-medium">No monthly contracts</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <CheckCircle className="text-blue-500" size={20} />
                        <span className="font-medium">Setup in under 10 minutes</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <CheckCircle className="text-blue-500" size={20} />
                        <span className="font-medium">Works with any phone number</span>
                    </div>
                </div>
            </div>
            <div className="mt-12 md:mt-0 md:w-1/2 grid grid-cols-2 gap-6">
                <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800">
                    <div className="text-4xl font-black text-blue-500 mb-2">94%</div>
                    <div className="text-sm text-slate-400 font-bold uppercase tracking-wider">Answer Rate</div>
                </div>
                <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800">
                    <div className="text-4xl font-black text-emerald-500 mb-2">+32%</div>
                    <div className="text-sm text-slate-400 font-bold uppercase tracking-wider">Booking Lift</div>
                </div>
                <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800">
                    <div className="text-4xl font-black text-orange-500 mb-2">0s</div>
                    <div className="text-sm text-slate-400 font-bold uppercase tracking-wider">Wait Time</div>
                </div>
                <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800">
                    <div className="text-4xl font-black text-indigo-500 mb-2">$0</div>
                    <div className="text-sm text-slate-400 font-bold uppercase tracking-wider">Missed Revenue</div>
                </div>
            </div>
          </div>
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-8 text-center bg-slate-50">
        <h2 className="text-4xl font-bold mb-6 text-slate-900">Ready to recapture your time?</h2>
        <p className="text-slate-600 mb-10 max-w-xl mx-auto">Join the dozens of plumbing companies scaling their operations with Cameron's AI Receptionist.</p>
        <Link to="/dashboard" className="bg-blue-600 text-white px-10 py-5 rounded-2xl font-bold text-xl hover:bg-blue-700 transition-all shadow-2xl shadow-blue-500/30">
          Go to Dashboard
        </Link>
      </section>

      {/* Footer */}
      <footer className="py-12 px-8 border-t border-slate-100 max-w-7xl mx-auto text-center">
        <p className="text-slate-400 text-sm">© 2026 Cameron's AI Receptionist. All rights reserved.</p>
      </footer>
    </div>
  );
};

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; desc: string }> = ({ icon, title, desc }) => (
  <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-200 hover:border-blue-300 transition-all group">
    <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
    <p className="text-slate-600 leading-relaxed">{desc}</p>
  </div>
);

export default LandingPage;
