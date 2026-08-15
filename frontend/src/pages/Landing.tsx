import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  Zap, 
  TrendingUp, 
  Leaf, 
  Award, 
  Users, 
  DollarSign,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Building2,
  Briefcase,
  X,
  Activity,
  Globe2,
  Cpu
} from 'lucide-react';
import { formatCurrency } from '../utils/calculations';
import { testimonials } from '../data/mockData';

interface LandingProps {
  onNavigate: (page: string) => void;
}

const Landing: React.FC<LandingProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState<'corporate' | 'sme'>('corporate');
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [showUserTypeDialog, setShowUserTypeDialog] = useState(false);
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Mouse tracking for dynamic light effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const features = [
    {
      icon: Shield,
      title: 'Institutional Grade Security',
      description: 'Bank-level encryption and secure asset custody protocols ensuring your capital is protected at all times.',
      color: 'from-cyan-400 to-blue-500',
      shadow: 'shadow-[0_0_30px_rgba(34,211,238,0.3)]'
    },
    {
      icon: Cpu,
      title: 'AI Risk Intelligence',
      description: 'Proprietary machine learning algorithms processing millions of data points for precise creditworthiness analysis.',
      color: 'from-purple-400 to-indigo-500',
      shadow: 'shadow-[0_0_30px_rgba(168,85,247,0.3)]'
    },
    {
      icon: Zap,
      title: 'Real-time Settlement',
      description: 'Automated fund deployment and instant payment processing via our high-speed transactional engine.',
      color: 'from-orange-400 to-pink-500',
      shadow: 'shadow-[0_0_30px_rgba(251,146,60,0.3)]'
    },
    {
      icon: Globe2,
      title: 'Global ESG Integration',
      description: 'Built-in Environmental and Social Governance scoring, allowing you to track the real-world impact of your capital.',
      color: 'from-emerald-400 to-teal-500',
      shadow: 'shadow-[0_0_30px_rgba(52,211,153,0.3)]'
    }
  ];

  const corporateBenefits = [
    { title: 'Alpha Generation', description: 'Consistently target 8-15% annual returns, outperforming traditional treasury money market funds.' },
    { title: 'Algorithmic Diversification', description: 'Capital is automatically spread across thousands of high-quality loans to mitigate exposure risk.' },
    { title: 'Verifiable Impact', description: 'Every dollar deployed supports verified small businesses, enhancing your corporate ESG rating.' },
    { title: 'Frictionless Liquidity', description: 'Advanced secondary market mechanics allow you to exit positions and free up cash when needed.' }
  ];

  const smeBenefits = [
    { title: 'Instant Approvals', description: 'Our AI engine reviews your financials in seconds, providing a decision within 24 hours.' },
    { title: 'Zero Hidden Fees', description: 'Transparent 5.9-18% APR based purely on your business data. No origination tricks.' },
    { title: 'Automated Tracking', description: 'A sleek dashboard to monitor your balances, upcoming payments, and credit health.' },
    { title: 'Growth Capital', description: 'Secure anywhere from $5,000 to $500,000 to purchase inventory, hire staff, or expand.' }
  ];

  const faqItems = [
    {
      question: 'How is DefiCorp different from a traditional bank?',
      answer: 'We bypass the legacy banking infrastructure. By connecting corporate treasuries directly with SMEs and using AI for underwriting, we eliminate massive overhead—passing higher yields to lenders and lower rates to borrowers.'
    },
    {
      question: 'What happens if a business defaults on a loan?',
      answer: 'We utilize a sophisticated fractional reserve and insurance pool. Furthermore, our AI maintains a historical default rate of just 2.1%. In the rare event of a default, capital protection mechanisms limit exposure to any single lender.'
    },
    {
      question: 'How fast can a business receive funding?',
      answer: 'Once approved, our automated settlement engine can disburse funds to your linked operational bank account on the very same business day.'
    },
    {
      question: 'Is my corporate data secure?',
      answer: 'Absolutely. We use SOC2 compliant infrastructure, AES-256 encryption at rest, and TLS 1.3 in transit. Your financial data is never sold or shared with third parties.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#0A0F1C] overflow-hidden text-gray-200 selection:bg-blue-500/30">
      
      {/* Dynamic Background Glow */}
      <div 
        className="pointer-events-none fixed inset-0 z-0 opacity-40 transition-transform duration-1000 ease-out"
        style={{
          background: `radial-gradient(circle 800px at ${mousePos.x}px ${mousePos.y}px, rgba(29, 78, 216, 0.15), transparent 80%)`
        }}
      />
      
      {/* Decorative Orbs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-600/20 blur-[120px]" />
        <div className="absolute top-[40%] right-[20%] w-[30%] h-[30%] rounded-full bg-cyan-600/10 blur-[100px]" />
      </div>

      {/* Hero Section */}
      <section className="relative z-10 pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col items-center text-center min-h-[90vh] justify-center">
        
        {/* Animated Badge */}
        <div className="inline-flex items-center space-x-2 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full px-4 py-2 mb-8 animate-fade-in-up">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
          </span>
          <span className="text-sm font-medium text-gray-300">Platform v2.0 is now live</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold mb-8 tracking-tight animate-fade-in-up animation-delay-100">
          Intelligent Liquidity <br className="hidden md:block"/>
          <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
            For The Modern Enterprise
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl leading-relaxed animate-fade-in-up animation-delay-200">
          Transform your idle corporate treasury into a powerful growth engine. 
          Connect directly with vetted businesses through our AI-powered lending protocol.
        </p>

        {/* CTA Cards (Glassmorphism) */}
        <div className="grid md:grid-cols-2 gap-6 w-full max-w-4xl animate-fade-in-up animation-delay-300">
          <div className="group relative rounded-3xl p-[1px] bg-gradient-to-b from-blue-500/50 to-purple-500/10 hover:to-purple-500/50 transition-all duration-500">
            <div className="absolute inset-0 bg-blue-500/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
            <div className="relative h-full bg-[#0F172A]/90 backdrop-blur-xl rounded-[23px] p-8 flex flex-col items-center border border-white/5">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(59,130,246,0.4)] group-hover:scale-110 transition-transform duration-500">
                <Building2 className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Corporate Treasuries</h3>
              <p className="text-gray-400 mb-8 flex-grow">Deploy excess capital for superior yields with automated risk management.</p>
              <button 
                onClick={() => onNavigate('corporate')}
                className="w-full relative overflow-hidden group/btn bg-white/10 hover:bg-white/20 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 border border-white/10"
              >
                <span className="relative z-10 flex items-center justify-center">
                  Start Lending <ArrowRight className="ml-2 h-5 w-5 group-hover/btn:translate-x-1 transition-transform" />
                </span>
              </button>
            </div>
          </div>

          <div className="group relative rounded-3xl p-[1px] bg-gradient-to-b from-emerald-500/50 to-teal-500/10 hover:to-teal-500/50 transition-all duration-500">
            <div className="absolute inset-0 bg-emerald-500/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
            <div className="relative h-full bg-[#0F172A]/90 backdrop-blur-xl rounded-[23px] p-8 flex flex-col items-center border border-white/5">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(16,185,129,0.4)] group-hover:scale-110 transition-transform duration-500">
                <Briefcase className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Business Owners</h3>
              <p className="text-gray-400 mb-8 flex-grow">Access frictionless, non-dilutive capital to scale your operations rapidly.</p>
              <button 
                onClick={() => onNavigate('sme')}
                className="w-full relative overflow-hidden group/btn bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 shadow-[0_0_20px_rgba(16,185,129,0.3)]"
              >
                <span className="relative z-10 flex items-center justify-center">
                  Apply for Funding <ArrowRight className="ml-2 h-5 w-5 group-hover/btn:translate-x-1 transition-transform" />
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Floating Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20 w-full animate-fade-in-up animation-delay-400">
          {[
            { label: 'Capital Deployed', value: '$2.8B+' },
            { label: 'Active Lenders', value: '450+' },
            { label: 'SMEs Funded', value: '15k+' },
            { label: 'Platform Uptime', value: '99.99%' }
          ].map((stat, i) => (
            <div key={i} className="bg-white/5 backdrop-blur-md border border-white/5 rounded-2xl p-6 text-center hover:bg-white/10 transition-colors">
              <div className="text-2xl md:text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Architecture Section */}
      <section className="relative z-10 py-32 border-t border-white/5 bg-[#0F172A]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">Engineered for Excellence</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              A sophisticated technology stack designed to completely eliminate friction in B2B capital markets.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="group relative bg-[#1E293B]/40 backdrop-blur-xl border border-white/5 rounded-3xl p-8 hover:bg-[#1E293B]/80 transition-all duration-500 overflow-hidden">
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${feature.color} opacity-10 rounded-full blur-2xl group-hover:opacity-20 transition-opacity`} />
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 ${feature.shadow}`}>
                  <feature.icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{feature.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="relative z-10 py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col items-center mb-16">
            <div className="bg-[#1E293B] p-1 rounded-2xl flex border border-white/10 shadow-2xl">
              <button
                onClick={() => setActiveTab('corporate')}
                className={`px-8 py-3 rounded-xl font-bold transition-all duration-300 ${
                  activeTab === 'corporate'
                    ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                For Corporate Treasurers
              </button>
              <button
                onClick={() => setActiveTab('sme')}
                className={`px-8 py-3 rounded-xl font-bold transition-all duration-300 ${
                  activeTab === 'sme'
                    ? 'bg-gradient-to-r from-emerald-600 to-emerald-500 text-white shadow-lg'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                For Growing Businesses
              </button>
            </div>
          </div>

          <div className="max-w-5xl mx-auto bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-x-12 gap-y-10">
              {(activeTab === 'corporate' ? corporateBenefits : smeBenefits).map((benefit, index) => (
                <div key={index} className="flex gap-4">
                  <div className={`w-12 h-12 shrink-0 rounded-full flex items-center justify-center border ${
                    activeTab === 'corporate' 
                      ? 'bg-blue-500/10 border-blue-500/30 text-blue-400' 
                      : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                  }`}>
                    <CheckCircle className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2">{benefit.title}</h4>
                    <p className="text-gray-400 leading-relaxed">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ & CTA Section */}
      <section className="relative z-10 py-32 border-t border-white/5 bg-gradient-to-b from-transparent to-[#050A15]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">Common Questions</h2>
          </div>

          <div className="space-y-4 mb-32">
            {faqItems.map((item, index) => (
              <div key={index} className="bg-[#1E293B]/40 backdrop-blur-sm border border-white/5 rounded-2xl overflow-hidden transition-all duration-300 hover:bg-[#1E293B]/60">
                <button
                  onClick={() => setExpandedFAQ(expandedFAQ === index ? null : index)}
                  className="w-full px-8 py-6 text-left flex justify-between items-center focus:outline-none"
                >
                  <span className="font-semibold text-lg text-white">{item.question}</span>
                  <ChevronRight className={`h-6 w-6 text-gray-400 transform transition-transform duration-300 ${
                    expandedFAQ === index ? 'rotate-90 text-blue-400' : ''
                  }`} />
                </button>
                <div 
                  className={`px-8 overflow-hidden transition-all duration-500 ease-in-out ${
                    expandedFAQ === index ? 'max-h-48 pb-6 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <p className="text-gray-400 leading-relaxed">{item.answer}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Final CTA */}
          <div className="relative rounded-3xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-90 mix-blend-multiply" />
            <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 p-12 text-center">
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">Experience the Future of Finance</h2>
              <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
                Join the platform that is reshaping how institutional capital flows to the real economy.
              </p>
              <button
                onClick={() => setShowUserTypeDialog(true)}
                className="bg-white text-blue-900 px-10 py-5 rounded-xl font-bold text-lg hover:bg-gray-100 hover:scale-105 transition-all duration-300 shadow-[0_0_40px_rgba(255,255,255,0.3)]"
              >
                Enter the Ecosystem
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* User Type Selection Modal */}
      {showUserTypeDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-fade-in">
          <div className="bg-[#0F172A] border border-white/10 rounded-3xl max-w-2xl w-full p-8 shadow-2xl relative overflow-hidden">
            {/* Ambient glow in modal */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[200%] h-32 bg-blue-500/20 blur-[100px] pointer-events-none" />
            
            <button
              onClick={() => setShowUserTypeDialog(false)}
              className="absolute top-6 right-6 text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-full p-2 transition-colors"
            >
              <X className="h-6 w-6" />
            </button>

            <h3 className="text-3xl font-bold text-white mb-2 text-center">Select Your Path</h3>
            <p className="text-gray-400 text-center mb-10">How would you like to interact with DefiCorp?</p>

            <div className="grid md:grid-cols-2 gap-6">
              <div 
                onClick={() => {
                  setShowUserTypeDialog(false);
                  onNavigate('corporate');
                }}
                className="group cursor-pointer border border-blue-500/30 bg-blue-500/5 hover:bg-blue-500/10 rounded-2xl p-8 transition-all duration-300 text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center mx-auto mb-6 shadow-[0_0_20px_rgba(59,130,246,0.3)] group-hover:scale-110 transition-transform">
                  <Building2 className="h-8 w-8 text-white" />
                </div>
                <h4 className="text-xl font-bold text-white mb-3">Corporate Lender</h4>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">Deploy excess treasury funds and earn premium yields while supporting business growth.</p>
                <span className="text-blue-400 font-semibold group-hover:text-blue-300 flex items-center justify-center">
                  Continue as Lender <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>

              <div 
                onClick={() => {
                  setShowUserTypeDialog(false);
                  onNavigate('sme');
                }}
                className="group cursor-pointer border border-emerald-500/30 bg-emerald-500/5 hover:bg-emerald-500/10 rounded-2xl p-8 transition-all duration-300 text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center mx-auto mb-6 shadow-[0_0_20px_rgba(16,185,129,0.3)] group-hover:scale-110 transition-transform">
                  <Briefcase className="h-8 w-8 text-white" />
                </div>
                <h4 className="text-xl font-bold text-white mb-3">Growing Business</h4>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">Access fast, affordable funding with transparent terms and rapid AI-driven approval.</p>
                <span className="text-emerald-400 font-semibold group-hover:text-emerald-300 flex items-center justify-center">
                  Apply for Capital <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Landing;