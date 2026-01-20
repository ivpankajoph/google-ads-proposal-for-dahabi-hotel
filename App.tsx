
import React, { useState } from 'react';
import { 
  ShieldCheck, 
  ChevronRight, 
  ArrowRight,
  Info,
  DollarSign,
  PieChart,
  Layout,
  MousePointerClick,
  Target,
  Clock,
  CheckCircle2,
  TrendingUp,
  Star,
  Zap,
  Phone,
  Mail,
  MapPin as MapPinIcon,
  Search as SearchIcon,
  Sparkles // Added Sparkles to resolve the import error on line 241
} from 'lucide-react';
import { PLATFORMS, KEYWORDS, AD_EXTENSIONS, OBJECTIVES } from './constants';
import AIAssistant from './components/AIAssistant'; // Integrated the AIAssistant component

const App: React.FC = () => {
  return (
    <div className="min-h-screen font-sans selection:bg-blue-100 pb-20 bg-[#f8f9fa]">
      {/* Dynamic Header / Hero */}
      <header className="relative bg-white pt-24 pb-20 overflow-hidden border-b">
        <div className="absolute top-0 left-0 w-full h-1.5 flex">
          {/* Replaced potentially undefined Tailwind classes with explicit hex codes from constants.tsx */}
          <div className="flex-1 bg-[#4285F4]"></div>
          <div className="flex-1 bg-[#EA4335]"></div>
          <div className="flex-1 bg-[#FBBC05]"></div>
          <div className="flex-1 bg-[#34A853]"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="max-w-2xl text-center lg:text-left">
              <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase bg-blue-50 text-blue-600 mb-6 border border-blue-100">
                Premium Growth Strategy
              </span>
              <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-6">
                Google Ads <br/>Promotion <span className="text-blue-600">Proposal</span>
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed font-light mb-10">
                A data-driven digital roadmap for <span className="font-bold text-slate-800 border-b-4 border-[#FBBC05]">Dahabi Hotel</span> to dominate airport-related searches and skyrocket direct bookings.
              </p>
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                <button 
                  onClick={() => document.getElementById('platforms')?.scrollIntoView({ behavior: 'smooth' })}
                  className="px-8 py-4 bg-[#4285F4] text-white rounded-2xl font-bold shadow-xl shadow-blue-200 hover:bg-blue-600 transition-all flex items-center group scale-105 active:scale-100"
                >
                  Explore Strategy
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <div className="px-8 py-4 bg-white border border-slate-200 text-slate-500 rounded-2xl font-medium shadow-sm">
                  Partner: <span className="font-bold text-slate-900">Online Promotion House</span>
                </div>
              </div>
            </div>
            
            {/* Realistic Google Search Ad Mockup */}
            <div className="w-full max-w-lg relative group">
              <div className="absolute -inset-4 bg-gradient-to-tr from-blue-100 to-green-100 rounded-[2rem] blur-2xl opacity-50 group-hover:opacity-80 transition-opacity"></div>
              <div className="relative bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden">
                {/* Browser Header */}
                <div className="bg-slate-50 px-4 py-3 border-b flex items-center gap-3">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-400"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
                  </div>
                  <div className="flex-1 bg-white h-6 rounded-md border border-slate-200 px-2 flex items-center gap-2">
                    <SearchIcon className="w-3 h-3 text-slate-400" />
                    <span className="text-[10px] text-slate-400">hotel near delhi airport terminal 3</span>
                  </div>
                </div>
                
                {/* Ad Content */}
                <div className="p-6 space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className="text-[10px] font-bold text-slate-800 px-1 border border-slate-800 rounded">Ad</span>
                        <span className="text-xs text-slate-600">www.dahabihotel.com</span>
                      </div>
                      <h3 className="text-lg font-medium text-[#1a0dab] hover:underline cursor-pointer">
                        Dahabi Hotel Near Delhi Airport - Free Pickup - Book Direct & Save 15%
                      </h3>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-1 -mt-1">
                    {[1,2,3,4,5].map(i => <Star key={i} className="w-3 h-3 text-[#FBBC05] fill-current" />)}
                    <span className="text-[11px] text-[#70757a] ml-1">4.8 (250+ reviews) · 24/7 Check-in</span>
                  </div>
                  
                  <p className="text-sm text-[#4d5156] leading-relaxed">
                    Premium stay just 5 mins from IGI Airport. Modern rooms with high-speed Wi-Fi, 
                    24/7 room service & airport transfer. Clean, hygienic and budget-friendly.
                  </p>
                  
                  {/* Extensions Mock */}
                  <div className="grid grid-cols-2 gap-y-2 gap-x-4 pt-2 border-t border-slate-50">
                    <div className="text-xs font-medium text-[#1a0dab] hover:underline cursor-pointer flex items-center gap-1">
                      <Zap className="w-3 h-3" /> Rooms & Suites
                    </div>
                    <div className="text-xs font-medium text-[#1a0dab] hover:underline cursor-pointer flex items-center gap-1">
                      <Clock className="w-3 h-3" /> Special Offers
                    </div>
                    <div className="text-xs font-medium text-[#1a0dab] hover:underline cursor-pointer flex items-center gap-1">
                      <MapPinIcon className="w-3 h-3" /> View Location
                    </div>
                    <div className="text-xs font-medium text-[#1a0dab] hover:underline cursor-pointer flex items-center gap-1">
                      <Phone className="w-3 h-3" /> Call for Booking
                    </div>
                  </div>
                  
                  <div className="mt-2 bg-blue-50 text-blue-700 p-2 rounded flex items-center justify-between">
                     <span className="text-[10px] font-bold uppercase tracking-wider">Live Campaign Preview</span>
                     <span className="px-2 py-0.5 bg-[#34A853] text-white text-[9px] rounded-full font-bold">ACTIVE</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Sections */}
      <main className="max-w-7xl mx-auto px-6 py-20 space-y-32">
        
        {/* Introduction Section */}
        <section id="intro" className="grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl font-bold text-slate-900 flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-[#4285F4]">
                <div className="w-6 h-6 flex items-center justify-center font-bold">i</div>
              </div>
              Introduction
            </h2>
            <div className="prose prose-slate prose-lg max-w-none text-slate-600 leading-relaxed">
              <p className="text-lg">
                <strong>Online Promotion House</strong> is a premier digital marketing agency specializing in the hospitality vertical. We don't just "run ads"; we engineer <strong>high-conversion ecosystems</strong> that turn casual searchers into confirmed hotel guests.
              </p>
              <p>
                For <strong>Dahabi Hotel</strong>, our mission is to cut through the noise of OTAs (Online Travel Agencies) and establish a direct connection with the thousands of travelers passing through IGI Airport daily. This proposal outlines a multi-layered Google Ads strategy designed for <strong>maximum ROI, brand recall, and immediate lead generation</strong>.
              </p>
              <div className="p-6 bg-[#4285F4]/5 border border-blue-100 rounded-2xl flex gap-4">
                 <ShieldCheck className="w-6 h-6 text-[#4285F4] shrink-0" />
                 <div>
                   <h4 className="font-bold text-slate-900">Proven Expertise</h4>
                   <p className="text-sm text-slate-500">Years of experience in hotel lead generation specifically for the Delhi/NCR airport hub market.</p>
                 </div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 bg-slate-900 rounded-[2.5rem] rotate-2 scale-105 opacity-5"></div>
            <div className="relative bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-xl space-y-8">
              <h3 className="text-2xl font-bold text-slate-800 mb-2">Campaign Objectives</h3>
              <div className="space-y-4">
                {OBJECTIVES.map((obj, i) => (
                  <div key={i} className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 group hover:border-[#4285F4] transition-colors">
                    <div className="w-8 h-8 bg-white rounded-lg shadow-sm flex items-center justify-center text-[#34A853] font-bold shrink-0">
                      {i + 1}
                    </div>
                    <span className="text-slate-700 font-semibold text-base leading-snug">{obj}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Platforms Grid */}
        <section id="platforms">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-bold text-slate-900">Multi-Channel Visibility</h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-lg">
              We leverage Google's entire ecosystem to capture demand at every touchpoint of the traveler's journey.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {PLATFORMS.map((platform, i) => (
              <div key={i} className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all group overflow-hidden relative">
                <div className="absolute top-0 right-0 w-32 h-32 opacity-5 -mr-8 -mt-8 rounded-full" style={{ backgroundColor: platform.color }}></div>
                <div 
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-8 text-white shadow-lg"
                  style={{ backgroundColor: platform.color }}
                >
                  {platform.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{platform.title}</h3>
                <p className="text-sm text-slate-500 mb-8 leading-relaxed h-20 overflow-hidden">{platform.description}</p>
                <div className="space-y-3">
                   <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Key Focus Areas</p>
                  {platform.features.map((feat, fi) => (
                    <div key={fi} className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                      <CheckCircle2 className="w-3.5 h-3.5" style={{ color: platform.color }} />
                      {feat}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Strategy Section */}
        <section className="grid lg:grid-cols-3 gap-12">
           <div className="lg:col-span-2 space-y-12">
              <div className="bg-slate-900 rounded-[3rem] p-12 text-white relative overflow-hidden shadow-2xl">
                <div className="absolute bottom-0 right-0 p-32 opacity-10 bg-gradient-to-tl from-[#4285F4] to-transparent rounded-full translate-y-1/2 translate-x-1/2"></div>
                <div className="relative z-10 space-y-10">
                   <div className="flex items-center gap-4">
                      <div className="p-3 bg-[#FBBC05]/20 rounded-2xl">
                        <Target className="w-8 h-8 text-[#FBBC05]" />
                      </div>
                      <h2 className="text-3xl font-bold">Conversion-First Keyword Strategy</h2>
                   </div>
                   <p className="text-slate-400 text-lg leading-relaxed">
                     We don't just target keywords; we target <strong>user intent</strong>.
                   </p>
                   <div className="grid sm:grid-cols-2 gap-4">
                      {KEYWORDS.map((kw, i) => (
                        <div key={i} className="flex items-center gap-3 p-4 bg-white/5 rounded-2xl border border-white/10 hover:border-[#4285F4]/50 transition-all">
                           <SearchIcon className="w-4 h-4 text-[#4285F4]" />
                           <span className="font-medium text-sm">{kw}</span>
                        </div>
                      ))}
                   </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6">
                  <div className="w-12 h-12 bg-red-50 text-[#EA4335] rounded-2xl flex items-center justify-center">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">Ad Creative Mastery</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    We use dynamic keyword insertion (DKI) to make sure your ad title matches exactly what the user typed.
                  </p>
                </div>
                <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6">
                  <div className="w-12 h-12 bg-green-50 text-[#34A853] rounded-2xl flex items-center justify-center">
                    <Layout className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">Landing Page Power</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    We optimize booking flows to be mobile-first, ensuring high-speed loading.
                  </p>
                </div>
              </div>
           </div>

           <div className="space-y-8">
              <div className="bg-gradient-to-b from-blue-600 to-blue-800 rounded-[3rem] p-10 text-white shadow-xl shadow-blue-200 sticky top-8">
                <h3 className="text-2xl font-bold mb-6">Online Promotion House Edge</h3>
                <div className="space-y-8">
                  {[
                    { title: "Niche Experience", desc: "Dedicated hospitality specialists who understand airport occupancy trends." },
                    { title: "Direct Booking Focus", desc: "Our primary metric is direct phone inquiries." },
                    { title: "Transparency First", desc: "Live dashboard access and weekly reports." },
                    { title: "ROI Driven", desc: "We optimize for the lowest Cost Per Lead (CPL)." }
                  ].map((item, i) => (
                    <div key={i} className="space-y-1">
                      <h4 className="font-bold text-[#FBBC05] flex items-center gap-2">
                         <div className="w-1.5 h-1.5 rounded-full bg-[#FBBC05]"></div>
                         {item.title}
                      </h4>
                      <p className="text-sm text-blue-100/80 leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
           </div>
        </section>

        {/* Costing Section */}
        <section id="commercials" className="space-y-12">
          <div className="text-center space-y-2">
             <h2 className="text-4xl font-extrabold text-slate-900">Commercials & Investment</h2>
             <p className="text-slate-500 text-lg">A transparent breakdown of your digital marketing investment.</p>
          </div>
          
          <div className="bg-white rounded-[3.5rem] border border-slate-100 shadow-2xl overflow-hidden">
            <div className="grid lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x border-slate-100">
              <div className="p-12 space-y-6 hover:bg-slate-50 transition-colors group text-center lg:text-left">
                <div className="w-16 h-16 rounded-2xl bg-blue-50 text-[#4285F4] flex items-center justify-center font-bold text-2xl mx-auto lg:mx-0 group-hover:scale-110 transition-transform">01</div>
                <div>
                  <h4 className="text-2xl font-bold text-slate-900 mb-2">Google Ad Spend</h4>
                  <p className="text-4xl font-black text-slate-900">₹45,000 <span className="text-base font-normal text-slate-400">+ GST</span></p>
                </div>
              </div>
              <div className="p-12 space-y-6 hover:bg-slate-50 transition-colors group text-center lg:text-left">
                <div className="w-16 h-16 rounded-2xl bg-red-50 text-[#EA4335] flex items-center justify-center font-bold text-2xl mx-auto lg:mx-0 group-hover:scale-110 transition-transform">02</div>
                <div>
                  <h4 className="text-2xl font-bold text-slate-900 mb-2">Management Fee</h4>
                  <p className="text-4xl font-black text-slate-900">20% <span className="text-base font-normal text-slate-400">of Ad Spend</span></p>
                </div>
              </div>
              <div className="p-12 space-y-6 hover:bg-slate-50 transition-colors group text-center lg:text-left">
                <div className="w-16 h-16 rounded-2xl bg-yellow-50 text-[#FBBC05] flex items-center justify-center font-bold text-2xl mx-auto lg:mx-0 group-hover:scale-110 transition-transform">03</div>
                <div>
                  <h4 className="text-2xl font-bold text-slate-900 mb-2">Campaign Period</h4>
                  <p className="text-4xl font-black text-slate-900">60 Days <span className="text-base font-normal text-slate-400">Commitment</span></p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final Interactive Contact Section (Replaces buttons and AI agent) */}
        <section className="text-center py-24 relative overflow-hidden bg-slate-900 rounded-[4rem] shadow-2xl">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(#4285F4_1px,transparent_1px)] [background-size:20px_20px]"></div>
          
          <div className="max-w-4xl mx-auto space-y-12 relative z-10 px-6">
            <div className="space-y-4">
              <h2 className="text-5xl md:text-6xl font-black text-white leading-tight">
                Ready to Drive Direct Bookings to <span className="text-[#FBBC05]">Dahabi Hotel?</span>
              </h2>
              <p className="text-xl text-slate-400 font-light max-w-2xl mx-auto">
                Take full control of your occupancy and revenue. Connect with our dedicated hospitality team to initiate your campaign.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 pt-8">
              {/* Phone Card */}
              <div className="bg-white/5 border border-white/10 p-10 rounded-[2.5rem] backdrop-blur-md group hover:bg-white/10 transition-all shadow-xl">
                 <div className="w-16 h-16 bg-[#4285F4] text-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform">
                   <Phone className="w-8 h-8" />
                 </div>
                 <h3 className="text-[#FBBC05] font-bold uppercase tracking-widest text-xs mb-2">Customer Care</h3>
                 <a href="tel:+916262914149" className="text-2xl md:text-3xl font-bold text-white block hover:text-[#4285F4] transition-colors">
                   +91 62629-14149
                 </a>
                 <p className="text-slate-500 text-sm mt-4">Direct Strategy & Support Line</p>
              </div>

              {/* Email Card */}
              <div className="bg-white/5 border border-white/10 p-10 rounded-[2.5rem] backdrop-blur-md group hover:bg-white/10 transition-all shadow-xl">
                 <div className="w-16 h-16 bg-[#34A853] text-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green-500/20 group-hover:scale-110 transition-transform">
                   <Mail className="w-8 h-8" />
                 </div>
                 <h3 className="text-[#FBBC05] font-bold uppercase tracking-widest text-xs mb-2">Official Email</h3>
                 <a href="mailto:info@onlinepromotionhouse.com" className="text-xl md:text-2xl font-bold text-white block hover:text-[#34A853] transition-colors break-all">
                   info@onlinepromotionhouse.com
                 </a>
                 <p className="text-slate-500 text-sm mt-4">24-Hour Response Guarantee</p>
              </div>
            </div>

            <div className="pt-10">
               <div className="inline-flex items-center gap-2 px-6 py-2 bg-white/5 rounded-full border border-white/5 text-slate-400 text-xs font-bold uppercase tracking-widest">
                  <div className="w-2 h-2 rounded-full bg-[#34A853] animate-pulse"></div>
                  Valid for 15 days from presentation
               </div>
            </div>
          </div>
        </section>

      </main>

      {/* Footer Meta */}
      <footer className="bg-white border-t py-16">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 items-center gap-12">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="flex gap-1">
                <div className="w-3 h-3 rounded-full bg-[#4285F4]"></div>
                <div className="w-3 h-3 rounded-full bg-[#EA4335]"></div>
                <div className="w-3 h-3 rounded-full bg-[#FBBC05]"></div>
                <div className="w-3 h-3 rounded-full bg-[#34A853]"></div>
              </div>
              <span className="font-black text-xl text-slate-900 tracking-tight">Online Promotion House</span>
            </div>
            <p className="text-slate-500 max-w-sm">High Performing Google ads Proposal</p>
          </div>
          <div className="flex flex-col md:items-end gap-4">
            <div className="flex gap-8 text-sm font-bold text-slate-400 uppercase tracking-widest">
               <a href="#" className="hover:text-[#4285F4] transition-colors">Strategy</a>
               <a href="#" className="hover:text-[#4285F4] transition-colors">Pricing</a>
               <a href="#" className="hover:text-[#4285F4] transition-colors">Contact</a>
            </div>
            <p className="text-sm text-slate-400">© 2026 Digital Strategy Proposal. Confidential for Dahabi Hotel Management.</p>
          </div>
        </div>
      </footer>
      {/* Mounted the AIAssistant here to enable support interactions */}
      <AIAssistant />
    </div>
  );
};

export default App;
