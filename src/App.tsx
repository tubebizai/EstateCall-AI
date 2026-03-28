import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  Calendar, 
  CheckCircle2, 
  ArrowRight, 
  Play, 
  Users, 
  Clock, 
  BarChart3, 
  ShieldCheck, 
  Zap, 
  MessageSquare,
  ChevronRight,
  Menu,
  X,
  TrendingUp,
  Database,
  Smartphone
} from 'lucide-react';

// --- Components ---

const Button = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  ...props 
}: { 
  children: React.ReactNode; 
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'; 
  className?: string;
  [key: string]: any;
}) => {
  const baseStyles = "px-6 py-3 rounded-full font-medium transition-all duration-200 inline-flex items-center justify-center gap-2 text-sm md:text-base cursor-pointer";
  const variants = {
    primary: "accent-gradient text-white hover:shadow-[0_0_20px_rgba(79,140,255,0.4)] active:scale-95",
    secondary: "bg-white text-brand-bg hover:bg-brand-gray active:scale-95",
    outline: "border border-white/20 text-white hover:bg-white/5 active:scale-95",
    ghost: "text-white/70 hover:text-white hover:bg-white/5 active:scale-95"
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

const Card = ({ children, className = "", ...props }: { children: React.ReactNode; className?: string; [key: string]: any }) => (
  <div className={`glass rounded-3xl p-8 ${className}`} {...props}>
    {children}
  </div>
);

const Badge = ({ children }: { children: React.ReactNode }) => (
  <span className="px-3 py-1 rounded-full bg-brand-accent/10 border border-brand-accent/20 text-brand-accent text-xs font-semibold uppercase tracking-wider">
    {children}
  </span>
);

// --- Sections ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'py-4 glass border-b-0' : 'py-6 bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg accent-gradient flex items-center justify-center">
            <Phone className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight">EstateCall AI</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <a href="#how-it-works" className="text-sm text-white/70 hover:text-white transition-colors">How it Works</a>
          <a href="#benefits" className="text-sm text-white/70 hover:text-white transition-colors">Benefits</a>
          <a href="#roi" className="text-sm text-white/70 hover:text-white transition-colors">ROI Calculator</a>
          <Button variant="primary" className="px-5 py-2">Book a Demo</Button>
        </div>

        <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-x-0 border-b-0 overflow-hidden"
          >
            <div className="flex flex-col gap-4 p-6">
              <a href="#how-it-works" className="text-lg text-white/70" onClick={() => setIsMobileMenuOpen(false)}>How it Works</a>
              <a href="#benefits" className="text-lg text-white/70" onClick={() => setIsMobileMenuOpen(false)}>Benefits</a>
              <a href="#roi" className="text-lg text-white/70" onClick={() => setIsMobileMenuOpen(false)}>ROI Calculator</a>
              <Button variant="primary" className="w-full">Book a Demo</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-brand-accent/20 blur-[120px] rounded-full -z-10" />
      
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Badge>AI Voice Automation</Badge>
          <h1 className="text-5xl md:text-7xl font-extrabold mt-6 leading-[1.1] text-gradient">
            Never Miss a Property Inquiry Again
          </h1>
          <p className="text-lg md:text-xl text-white/60 mt-6 leading-relaxed max-w-lg">
            EstateCall AI answers every buyer call, qualifies serious prospects, and automatically books property site visits — 24/7.
          </p>
          
          <div className="space-y-4 mt-8">
            {[
              "Answer every inquiry instantly",
              "Qualify serious buyers automatically",
              "Book property visits while your team focuses on closing deals"
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="flex-shrink-0 w-5 h-5 rounded-full bg-brand-accent/20 flex items-center justify-center">
                  <CheckCircle2 className="w-3 h-3 text-brand-accent" />
                </div>
                <span className="text-white/80">{item}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 mt-10">
            <Button variant="primary" className="w-full sm:w-auto">Book Your Demo</Button>
            <Button variant="outline" className="w-full sm:w-auto">See How It Works</Button>
          </div>
          <p className="text-xs text-white/40 mt-4 text-center sm:text-left">
            Free demo • No commitment
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="glass rounded-[2rem] p-4 shadow-2xl relative z-10">
            <div className="bg-brand-bg/80 rounded-2xl p-6 border border-white/5">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-brand-accent flex items-center justify-center animate-pulse">
                    <Smartphone className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-white/40 uppercase tracking-widest">Active Call</p>
                    <p className="font-semibold">EstateCall AI Agent</p>
                  </div>
                </div>
                <div className="text-brand-accent text-sm font-mono">00:42</div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex justify-start">
                  <div className="bg-white/5 rounded-2xl rounded-tl-none p-4 max-w-[80%] text-sm text-white/80">
                    "Thanks for your interest in the 3-bedroom apartment. Are you looking for a 2 or 3 bedroom unit?"
                  </div>
                </div>
                <div className="flex justify-end">
                  <div className="bg-brand-accent/20 rounded-2xl rounded-tr-none p-4 max-w-[80%] text-sm text-white/90">
                    "I'm looking for a 3-bedroom one, preferably with a balcony."
                  </div>
                </div>
                <div className="flex justify-start">
                  <div className="bg-white/5 rounded-2xl rounded-tl-none p-4 max-w-[80%] text-sm text-white/80">
                    "Great! We have a few options. I've booked a viewing for you this Saturday at 11 AM. Does that work?"
                  </div>
                </div>
              </div>

              <div className="flex justify-center">
                <div className="flex items-end gap-1 h-12">
                  {[...Array(12)].map((_, i) => (
                    <motion.div
                      key={i}
                      animate={{ height: [8, 32, 12, 40, 16] }}
                      transition={{ 
                        repeat: Infinity, 
                        duration: 1.5, 
                        delay: i * 0.1,
                        ease: "easeInOut"
                      }}
                      className="w-1 bg-brand-accent rounded-full"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          {/* Decorative elements */}
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-brand-accent/30 blur-3xl rounded-full" />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-purple-500/20 blur-3xl rounded-full" />
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-20 text-center">
        <p className="text-sm text-white/40 uppercase tracking-[0.2em] mb-8">Helping modern real estate teams capture more buyers automatically</p>
        <div className="flex flex-wrap justify-center items-center gap-12 opacity-30 grayscale contrast-125">
          <span className="text-2xl font-bold">REMAX</span>
          <span className="text-2xl font-bold italic underline">Zillow</span>
          <span className="text-2xl font-bold tracking-tighter">Compass</span>
          <span className="text-2xl font-bold">Redfin</span>
          <span className="text-2xl font-bold">Century21</span>
        </div>
      </div>
    </section>
  );
};

const InteractiveDemo = () => {
  const [step, setStep] = useState(0);
  const [isSimulating, setIsSimulating] = useState(false);

  const script = [
    { speaker: 'Buyer', text: "I’m calling about the 3-bedroom apartment listing." },
    { speaker: 'AI', text: "Thanks for your interest. Are you looking for a 2 or 3 bedroom unit?" },
    { speaker: 'Buyer', text: "Definitely 3 bedrooms. We need the extra space for a home office." },
    { speaker: 'AI', text: "Understood. Are you looking to move in within the next 30 days?" },
    { speaker: 'Buyer', text: "Yes, our current lease ends next month." },
    { speaker: 'AI', text: "Perfect. I’ve booked a viewing for Saturday at 11 AM. I'll send the confirmation now." }
  ];

  const startSimulation = () => {
    setIsSimulating(true);
    setStep(0);
  };

  useEffect(() => {
    if (isSimulating && step < script.length - 1) {
      const timer = setTimeout(() => {
        setStep(s => s + 1);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [isSimulating, step]);

  return (
    <section className="py-24 bg-white/[0.02]">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <Badge>Interactive Demo</Badge>
        <h2 className="text-4xl md:text-5xl font-bold mt-6 text-gradient">Experience the AI That Handles Your Property Calls</h2>
        
        <div className="mt-16 glass rounded-[2.5rem] p-8 md:p-12 text-left relative overflow-hidden">
          {!isSimulating ? (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="w-20 h-20 rounded-full accent-gradient flex items-center justify-center mb-6 cursor-pointer hover:scale-110 transition-transform" onClick={startSimulation}>
                <Play className="w-8 h-8 text-white fill-white" />
              </div>
              <Button variant="primary" onClick={startSimulation}>Start AI Call Simulation</Button>
            </div>
          ) : (
            <div className="space-y-6">
              <AnimatePresence mode="popLayout">
                {script.slice(0, step + 1).map((line, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${line.speaker === 'AI' ? 'justify-start' : 'justify-end'}`}
                  >
                    <div className={`max-w-[80%] p-4 rounded-2xl ${line.speaker === 'AI' ? 'bg-white/5 border border-white/10 rounded-tl-none' : 'accent-gradient rounded-tr-none'}`}>
                      <p className="text-xs opacity-50 mb-1 font-bold uppercase tracking-wider">{line.speaker}</p>
                      <p className="text-sm md:text-base">{line.text}</p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              
              {step === script.length - 1 && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="pt-8 text-center"
                >
                  <div className="inline-flex items-center gap-2 text-brand-accent font-semibold mb-6">
                    <CheckCircle2 className="w-5 h-5" />
                    Site Visit Booked Successfully
                  </div>
                  <Button variant="primary" className="mx-auto">Book a Demo to Deploy This AI</Button>
                </motion.div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

const ProblemSection = () => {
  const problems = [
    {
      icon: <Phone className="w-6 h-6 text-red-400" />,
      title: "Missed Calls",
      desc: "Many buyers call after hours or during busy periods when your team is unavailable."
    },
    {
      icon: <Clock className="w-6 h-6 text-orange-400" />,
      title: "Slow Responses",
      desc: "Leads lose interest and move to competitors when they don’t get immediate answers."
    },
    {
      icon: <Users className="w-6 h-6 text-yellow-400" />,
      title: "Unqualified Conversations",
      desc: "Sales teams waste hours speaking with buyers who aren’t ready or don't fit the criteria."
    }
  ];

  return (
    <section className="py-24 max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-gradient">Real Estate Teams Lose Millions in Missed Property Inquiries</h2>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8">
        {problems.map((p, i) => (
          <Card key={i} className="hover:border-white/20 transition-colors group">
            <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              {p.icon}
            </div>
            <h3 className="text-xl font-bold mb-4">{p.title}</h3>
            <p className="text-white/60 leading-relaxed">{p.desc}</p>
          </Card>
        ))}
      </div>
      
      <div className="mt-16 text-center">
        <p className="text-xl text-white/80 font-medium">EstateCall AI eliminates these problems automatically.</p>
      </div>
    </section>
  );
};

const HowItWorks = () => {
  const steps = [
    { title: "Inquiry Received", desc: "Buyer calls or submits a property inquiry via your website or portal." },
    { title: "Instant Response", desc: "Our AI voice agent answers instantly, ensuring zero wait time for the buyer." },
    { title: "Intelligent Qualification", desc: "AI qualifies the buyer through natural conversation and criteria checking." },
    { title: "Automated Booking", desc: "AI checks your team's calendar and books a property site visit instantly." },
    { title: "Qualified Lead Delivery", desc: "Your sales team receives a confirmed, qualified lead with full conversation context." }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <Badge>The Process</Badge>
          <h2 className="text-4xl md:text-5xl font-bold mt-6 text-gradient">Your AI Sales Assistant for Property Inquiries</h2>
        </div>

        <div className="relative">
          {/* Connecting Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-linear-to-b from-brand-accent/0 via-brand-accent/50 to-brand-accent/0 -translate-x-1/2 hidden md:block" />
          
          <div className="space-y-12">
            {steps.map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`flex flex-col md:flex-row items-center gap-8 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                <div className="flex-1 text-center md:text-left">
                  <div className={`glass p-8 rounded-3xl inline-block w-full max-w-md ${i % 2 === 0 ? 'md:ml-auto' : 'md:mr-auto'}`}>
                    <div className="text-brand-accent font-bold mb-2">STEP {i + 1}</div>
                    <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                    <p className="text-white/60 text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </div>
                
                <div className="relative z-10 w-16 h-16 rounded-full accent-gradient flex items-center justify-center text-xl font-bold shadow-[0_0_20px_rgba(79,140,255,0.3)]">
                  {i + 1}
                </div>
                
                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const InputGroup = ({ label, value, onChange, min, max, step, isCurrency, isPercent }: any) => {
  const formatValue = (val: number) => {
    if (isCurrency) return `₹${Math.round(val).toLocaleString('en-IN')}`;
    if (isPercent) return `${val.toFixed(1)}%`;
    return Math.round(val);
  };

  return (
    <div>
      <div className="flex justify-between mb-2">
        <label className="text-xs font-medium text-white/60 uppercase tracking-wider">{label}</label>
        <span className="text-white font-bold">{formatValue(value)}</span>
      </div>
      <input 
        type="range" min={min} max={max} step={step} value={value} 
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-brand-accent"
      />
    </div>
  );
};

const StatRow = ({ label, value, highlight }: any) => (
  <div className="flex justify-between items-center py-3 border-b border-white/5 last:border-0">
    <span className="text-sm text-white/60">{label}</span>
    <motion.span 
      key={value}
      initial={{ opacity: 0, y: -2 }}
      animate={{ opacity: 1, y: 0 }}
      className={`font-bold ${highlight ? 'text-brand-accent' : 'text-white'}`}
    >
      {value}
    </motion.span>
  </div>
);

const ROICalculator = () => {
  const [monthlyInquiries, setMonthlyInquiries] = useState(100);
  const [missedRate, setMissedRate] = useState(40);
  const [bookingRate, setBookingRate] = useState(20);
  const [salesConvRate, setSalesConvRate] = useState(10);
  const [commission, setCommission] = useState(200000);

  // Constants for AI improvement
  const AI_SETUP_COST = 45000;
  const AI_MONTHLY_COST = 9999;
  const AI_ANNUAL_COST = AI_SETUP_COST + (AI_MONTHLY_COST * 12);

  // Current Performance
  const currentMissedInquiries = monthlyInquiries * (missedRate / 100);
  const currentQualifiedVisits = (monthlyInquiries - currentMissedInquiries) * (bookingRate / 100);
  const currentMonthlySales = currentQualifiedVisits * (salesConvRate / 100);
  const currentMonthlyRevenue = currentMonthlySales * commission;
  const currentAnnualRevenue = currentMonthlyRevenue * 12;

  // With EstateCall AI (100% answered, 50% higher booking, 2x conversion)
  const aiVisits = monthlyInquiries * (bookingRate * 1.5 / 100);
  const aiSales = aiVisits * (salesConvRate * 2 / 100);
  const aiMonthlyRevenue = aiSales * commission;
  const aiAnnualRevenue = aiMonthlyRevenue * 12;
  
  // ROI Results
  const additionalMonthlyRevenue = aiMonthlyRevenue - currentMonthlyRevenue;
  const additionalAnnualRevenue = aiAnnualRevenue - currentAnnualRevenue;
  const firstYearNetProfit = additionalAnnualRevenue - AI_ANNUAL_COST;
  const roiPercentage = Math.round((firstYearNetProfit / AI_ANNUAL_COST) * 100);
  const dealsToPay = Math.ceil(AI_ANNUAL_COST / commission);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <section id="roi" className="py-24 max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <Badge>ROI Calculator</Badge>
        <h2 className="text-4xl md:text-5xl font-bold mt-6 text-gradient">How Much Are Missed Calls Costing Your Business?</h2>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Panel 1: Inputs */}
        <Card className="lg:col-span-1">
          <h3 className="text-xl font-bold mb-8 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-brand-accent" />
            Business Inputs
          </h3>
          <div className="space-y-8">
            <InputGroup 
              label="Monthly Property Inquiries" 
              value={monthlyInquiries} 
              onChange={setMonthlyInquiries} 
              min={10} max={10000} step={10} 
            />
            <InputGroup 
              label="Missed Inquiry Rate (%)" 
              value={missedRate} 
              onChange={setMissedRate} 
              min={10} max={80} step={1} 
              isPercent 
            />
            <div className="p-3 bg-white/5 rounded-xl border border-white/10">
              <p className="text-[10px] text-white/40 uppercase tracking-wider mb-1">Why teams miss inquiries:</p>
              <ul className="text-[11px] text-white/60 space-y-1">
                <li>• After-hours calls</li>
                <li>• Busy sales teams</li>
                <li>• Slow response times</li>
              </ul>
            </div>
            <InputGroup 
              label="Site Visit Booking Rate (%)" 
              value={bookingRate} 
              onChange={setBookingRate} 
              min={5} max={60} step={1} 
              isPercent 
            />
            <InputGroup 
              label="Sales Conversion Rate (%)" 
              value={salesConvRate} 
              onChange={setSalesConvRate} 
              min={1} max={40} step={1} 
              isPercent 
            />
            <InputGroup 
              label="Avg. Property Commission" 
              value={commission} 
              onChange={setCommission} 
              min={50000} max={5000000} step={50000} 
              isCurrency 
            />
          </div>
        </Card>

        {/* Panel 2: Current Performance */}
        <Card className="bg-white/[0.02]">
          <h3 className="text-xl font-bold mb-8 flex items-center gap-2 text-white/80">
            <Users className="w-5 h-5" />
            Current Performance
          </h3>
          <div className="space-y-2">
            <StatRow label="Missed Inquiries" value={Math.round(currentMissedInquiries)} />
            <StatRow label="Qualified Visits" value={Math.round(currentQualifiedVisits)} />
            <StatRow label="Monthly Property Sales" value={currentMonthlySales.toFixed(1)} />
            <StatRow label="Monthly Revenue" value={formatCurrency(currentMonthlyRevenue)} />
            <StatRow label="Annual Revenue" value={formatCurrency(currentAnnualRevenue)} />
          </div>
        </Card>

        {/* Panel 3: With EstateCall AI */}
        <Card className="border-brand-accent/30 bg-brand-accent/5">
          <h3 className="text-xl font-bold mb-8 flex items-center gap-2 text-brand-accent">
            <Zap className="w-5 h-5" />
            With EstateCall AI
          </h3>
          <div className="space-y-2">
            <StatRow label="AI Visits (100% Answered)" value={Math.round(aiVisits)} highlight />
            <StatRow label="AI Sales (2x Conversion)" value={aiSales.toFixed(1)} highlight />
            <StatRow label="Monthly Revenue With AI" value={formatCurrency(aiMonthlyRevenue)} highlight />
            <StatRow label="Annual Revenue With AI" value={formatCurrency(aiAnnualRevenue)} highlight />
            <StatRow label="Annual AI Cost" value={formatCurrency(AI_ANNUAL_COST)} />
          </div>
        </Card>
      </div>

      {/* Powerful Visual Result Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-12 accent-gradient rounded-[3rem] p-10 md:p-16 text-center shadow-[0_20px_50px_rgba(79,140,255,0.3)]"
      >
        <p className="text-white/80 uppercase tracking-[0.3em] text-sm mb-4 font-bold">Potential Additional Revenue</p>
        <motion.h3 
          key={additionalAnnualRevenue}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-5xl md:text-7xl font-black text-white mb-6"
        >
          {formatCurrency(additionalAnnualRevenue)} <span className="text-2xl md:text-3xl font-normal opacity-80">/ year</span>
        </motion.h3>
        <p className="text-xl text-white/90 font-medium">
          “Missing property inquiries could be costing your business millions every year.”
        </p>
      </motion.div>

      {/* ROI Results Summary Bar */}
      <div className="mt-8 glass rounded-[2.5rem] p-8 md:p-12 border-brand-accent/40 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-2 h-full accent-gradient" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          <div>
            <p className="text-white/40 text-[10px] uppercase tracking-[0.2em] mb-2">Addl. Monthly Revenue</p>
            <motion.p key={additionalMonthlyRevenue} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-2xl md:text-3xl font-bold text-white">{formatCurrency(additionalMonthlyRevenue)}</motion.p>
          </div>
          <div>
            <p className="text-white/40 text-[10px] uppercase tracking-[0.2em] mb-2">First-Year Net Profit</p>
            <motion.p key={firstYearNetProfit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-2xl md:text-3xl font-bold text-brand-accent">{formatCurrency(firstYearNetProfit)}</motion.p>
          </div>
          <div>
            <p className="text-white/40 text-[10px] uppercase tracking-[0.2em] mb-2">First-Year ROI</p>
            <motion.p key={roiPercentage} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-2xl md:text-3xl font-bold text-white">{roiPercentage}%</motion.p>
          </div>
          <div>
            <p className="text-white/40 text-[10px] uppercase tracking-[0.2em] mb-2">Deals to Pay for AI</p>
            <motion.p key={dealsToPay} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-2xl md:text-3xl font-bold text-white">{dealsToPay} Deal{dealsToPay > 1 ? 's' : ''}</motion.p>
          </div>
        </div>
        
        <div className="mt-10 pt-10 border-t border-white/5 flex flex-col items-center">
          <p className="text-lg text-white/80 mb-10 font-medium text-center">
            “Just <span className="text-brand-accent font-bold">{dealsToPay}</span> closed property sale{dealsToPay > 1 ? 's' : ''} pays for the entire AI system.”
          </p>
          <div className="text-center">
             <h4 className="text-2xl md:text-3xl font-bold mb-4">See Your Exact ROI With EstateCall AI</h4>
             <Button variant="primary" className="px-12 py-4">Book Your Demo</Button>
             <p className="text-sm text-white/40 mt-4">Free consultation • No commitment</p>
          </div>
        </div>
      </div>
    </section>
  );
};

const Benefits = () => {
  const features = [
    { icon: <Clock />, title: "24/7 Call Handling", desc: "Never miss a buyer inquiry, even at 3 AM." },
    { icon: <ShieldCheck />, title: "AI Buyer Qualification", desc: "Only serious buyers reach your sales team." },
    { icon: <Calendar />, title: "Automatic Site Visit Booking", desc: "AI schedules appointments instantly on your calendar." },
    { icon: <Zap />, title: "Instant Lead Response", desc: "Respond to leads within seconds, not hours." },
    { icon: <Database />, title: "CRM Integration", desc: "Qualified leads are pushed directly into your existing CRM." },
    { icon: <TrendingUp />, title: "Sales Team Productivity", desc: "Agents focus on closing deals, not repetitive calls." }
  ];

  return (
    <section id="benefits" className="py-24 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <Badge>Features</Badge>
          <h2 className="text-4xl md:text-5xl font-bold mt-6 text-gradient">Built for High-Performing Real Estate Teams</h2>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <Card key={i} className="group hover:bg-white/10 transition-all duration-300">
              <div className="w-12 h-12 rounded-2xl bg-brand-accent/10 flex items-center justify-center mb-6 text-brand-accent group-hover:scale-110 transition-transform">
                {f.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{f.title}</h3>
              <p className="text-white/60 text-sm leading-relaxed">{f.desc}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

const FinalCTA = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto glass rounded-[4rem] p-12 md:p-24 text-center relative overflow-hidden">
        {/* Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-brand-accent/10 blur-[100px] -z-10" />
        
        <h2 className="text-5xl md:text-7xl font-extrabold text-gradient mb-8">Stop Missing Property Buyers</h2>
        <p className="text-xl text-white/60 mb-12 max-w-2xl mx-auto">
          Let AI answer every inquiry and book more site visits automatically. Join the future of real estate automation.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <Button variant="primary" className="w-full sm:w-auto px-12 py-5 text-lg">Book Your Demo</Button>
          <Button variant="outline" className="w-full sm:w-auto px-12 py-5 text-lg">Watch Demo</Button>
        </div>
        
        <div className="mt-12 flex items-center justify-center gap-8 text-white/40 text-sm">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-brand-accent" />
            Free demo
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-brand-accent" />
            No obligation
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-brand-accent" />
            30-day guarantee
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg accent-gradient flex items-center justify-center">
            <Phone className="w-4 h-4 text-white" />
          </div>
          <span className="text-lg font-bold tracking-tight">EstateCall AI</span>
        </div>
        
        <div className="flex items-center gap-8 text-sm text-white/40">
          <a href="#" className="hover:text-white transition-colors">About</a>
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Contact</a>
          <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
        </div>
        
        <p className="text-sm text-white/20">© 2026 EstateCall AI. All rights reserved.</p>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <InteractiveDemo />
        <ProblemSection />
        <HowItWorks />
        
        {/* Video Placeholder Section */}
        <section className="py-24 max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge>Product Tour</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mt-6 text-gradient">See EstateCall AI in Action</h2>
          </div>
          <div className="aspect-video glass rounded-[3rem] overflow-hidden relative group cursor-pointer">
            <img 
              src="https://picsum.photos/seed/realestate/1920/1080?blur=2" 
              alt="Demo Video Placeholder" 
              className="w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-24 h-24 rounded-full accent-gradient flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                <Play className="w-10 h-10 text-white fill-white" />
              </div>
            </div>
          </div>
          <div className="mt-12 text-center">
            <Button variant="primary" className="mx-auto">Book Your Personalized Demo</Button>
          </div>
        </section>

        <Benefits />
        <ROICalculator />

        {/* Risk Reversal */}
        <section className="py-24 bg-brand-accent/5">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold text-gradient">Try EstateCall AI Risk-Free</h2>
            <div className="mt-10 glass p-10 rounded-[2.5rem] border-brand-accent/30">
              <div className="text-2xl font-bold mb-4">30-Day Performance Guarantee</div>
              <p className="text-white/60 leading-relaxed">
                If EstateCall AI does not increase your qualified buyer inquiries within the first 30 days, you don’t pay. We are that confident in our technology.
              </p>
            </div>
          </div>
        </section>

        {/* Competitor Pressure */}
        <section className="py-24 max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gradient">Your Competitors Are Already Moving Toward AI</h2>
              <p className="text-lg text-white/60 mt-6 leading-relaxed">
                Modern buyers expect instant responses. In real estate, speed is the ultimate competitive advantage. Companies that respond fastest win the deal.
              </p>
              <p className="text-lg text-white/60 mt-4 leading-relaxed">
                EstateCall AI ensures your team never loses buyers due to slow response times or missed calls.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="glass p-6 rounded-2xl flex flex-col items-center text-center">
                <div className="text-3xl font-bold text-brand-accent mb-2">10x</div>
                <p className="text-xs text-white/40 uppercase">Faster Response</p>
              </div>
              <div className="glass p-6 rounded-2xl flex flex-col items-center text-center">
                <div className="text-3xl font-bold text-brand-accent mb-2">100%</div>
                <p className="text-xs text-white/40 uppercase">Call Coverage</p>
              </div>
              <div className="glass p-6 rounded-2xl flex flex-col items-center text-center">
                <div className="text-3xl font-bold text-brand-accent mb-2">40%</div>
                <p className="text-xs text-white/40 uppercase">More Viewings</p>
              </div>
              <div className="glass p-6 rounded-2xl flex flex-col items-center text-center">
                <div className="text-3xl font-bold text-brand-accent mb-2">0</div>
                <p className="text-xs text-white/40 uppercase">Missed Leads</p>
              </div>
            </div>
          </div>
        </section>

        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
