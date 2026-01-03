import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileText, 
  Upload, 
  Cpu, 
  CheckCircle, 
  ArrowRight, 
  Shield, 
  Zap, 
  PieChart, 
  ChevronRight,
  TrendingUp,
  Award,
  CreditCard
} from 'lucide-react';

// --- Mock Data ---
const FINANCIAL_PRODUCTS = [
  {
    id: 1,
    name: "Growth Index Fund",
    category: "Investments",
    risk: "Medium",
    returns: "12% p.a.",
    description: "Perfect for long-term wealth creation with diversified exposure.",
    score: 95
  },
  {
    id: 2,
    name: "Elite Savings Account",
    category: "Banking",
    risk: "Low",
    returns: "4.5% p.a.",
    description: "High-yield savings with zero maintenance fees and instant liquidity.",
    score: 88
  },
  {
    id: 3,
    name: "Premium Rewards Card",
    category: "Credit",
    risk: "N/A",
    returns: "5% Cashback",
    description: "Optimized for your spending patterns in travel and dining.",
    score: 92
  }
];

// --- Components ---

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 p-8 flex justify-between items-center z-50 bg-black/50 backdrop-blur-xl border-b border-white/5">
    <div className="flex items-center gap-2 font-bold text-2xl tracking-tighter cursor-pointer hover:opacity-80 transition-opacity">
      <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
        <Shield className="w-6 h-6 text-white" />
      </div>
      <span>Orbital<span className="text-blue-500">Finance</span></span>
    </div>
    <div className="flex gap-10">
      <a href="#" className="nav-link">Products</a>
      <a href="#" className="nav-link">Security</a>
      <a href="#" className="nav-link">Enterprise</a>
    </div>
    <button className="bg-white/5 hover:bg-white/10 px-6 py-2.5 rounded-full text-sm font-bold transition-all border border-white/10 hover:border-white/20 hover:scale-105 active:scale-95 flex items-center gap-2">
      Contact Sales <ChevronRight className="w-4 h-4 opacity-50" />
    </button>
  </nav>
);

const Landing = ({ onStart }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    className="flex flex-col items-center justify-center min-h-screen text-center px-4"
  >
    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold mb-8 uppercase tracking-widest">
      <Zap className="w-3 h-3" /> GenAI Powered Onboarding
    </div>
    <h1 className="text-6xl md:text-8xl font-bold mb-6 tracking-tight">
      Automate Your <br />
      <span className="text-blue-500">Financial Future</span>
    </h1>
    <p className="text-slate-400 text-lg md:text-xl max-w-2xl mb-12 font-light leading-relaxed">
      Experience the next generation of account setup. Our AI extracts data in seconds, 
      verifies profiles, and recommends tailored products instantly.
    </p>
    <button onClick={onStart} className="glow-btn flex items-center gap-3 text-lg px-8 py-4">
      Get Started <ArrowRight className="w-5 h-5" />
    </button>
  </motion.div>
);

const DocumentUpload = ({ onComplete }) => {
  const [isUploading, setIsUploading] = useState(false);

  const handleUpload = () => {
    setIsUploading(true);
    setTimeout(() => {
      onComplete();
    }, 2000);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="glass p-12 max-w-xl w-full text-center"
      >
        <h2 className="text-3xl font-bold mb-4">Verification Documents</h2>
        <p className="text-slate-400 mb-8">Please upload a valid ID proof (Passport/DL) for our AI to process.</p>
        
        <div 
          onClick={handleUpload}
          className="border-2 border-dashed border-blue-500/30 rounded-3xl p-16 hover:border-blue-500/60 transition-colors cursor-pointer group"
        >
          {isUploading ? (
            <div className="flex flex-col items-center gap-4">
              <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
              <p className="font-semibold">Uploading...</p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-4">
              <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <Upload className="w-8 h-8 text-blue-500" />
              </div>
              <p className="text-lg font-medium">Click or drag files to upload</p>
              <p className="text-sm text-slate-500 text-center">Supported formats: PDF, JPG, PNG <br /> Max size: 10MB</p>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

const ProcessingAI = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const stages = [
    "Reading document OCR data...",
    "Verifying Identity authenticity...",
    "Extracting user profile attributes...",
    "Running risk assessment models...",
    "Generating product recommendations..."
  ];
  const [stageIndex, setStageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          onComplete();
          return 100;
        }
        return prev + 1;
      });
    }, 50);

    const stageInterval = setInterval(() => {
      setStageIndex(prev => (prev < stages.length - 1 ? prev + 1 : prev));
    }, 1000);

    return () => {
      clearInterval(interval);
      clearInterval(stageInterval);
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4">
      <div className="relative w-48 h-48 mb-12">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 border-t-4 border-blue-500 rounded-full"
        />
        <div className="absolute inset-4 glass rounded-full flex items-center justify-center flex-col">
          <Cpu className="w-10 h-10 text-blue-500 mb-2" />
          <span className="text-2xl font-bold">{progress}%</span>
        </div>
      </div>
      <h2 className="text-2xl font-semibold mb-2">Analyzing Profile</h2>
      <p className="text-slate-400 font-mono text-sm animate-pulse">{stages[stageIndex]}</p>
    </div>
  );
};

const Recommendations = ({ profile }) => {
  return (
    <div className="min-h-screen pt-32 pb-20 px-8 max-w-6xl mx-auto">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h2 className="text-4xl font-bold mb-2">Welcome Back, {profile.name}!</h2>
          <p className="text-slate-400">Our GenAI has analyzed your profile and found 3 perfect matches.</p>
        </div>
        <div className="flex gap-4">
          <div className="glass px-6 py-3 rounded-2xl flex items-center gap-3">
            <CheckCircle className="w-5 h-5 text-emerald-500" />
            <span className="text-sm font-medium">Identity Verified</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {FINANCIAL_PRODUCTS.map((product, idx) => (
          <motion.div 
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="glass p-8 flex flex-col group relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 blur-3xl -mr-16 -mt-16 group-hover:bg-blue-500/10 transition-colors" />
            <div className="bg-blue-500/10 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
              {idx === 0 ? <TrendingUp className="text-blue-400" /> : idx === 1 ? <Award className="text-blue-400" /> : <CreditCard className="text-blue-400" />}
            </div>
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">{product.category}</span>
              <div className="bg-emerald-500/10 text-emerald-400 text-xs px-2 py-1 rounded-md font-bold">
                {product.score}% Match
              </div>
            </div>
            <h3 className="text-2xl font-bold mb-4">{product.name}</h3>
            <p className="text-slate-400 text-sm mb-6 flex-grow">{product.description}</p>
            <div className="flex justify-between items-center pt-6 border-t border-white/5">
              <div>
                <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Est. Returns</p>
                <p className="text-blue-400 font-bold">{product.returns}</p>
              </div>
              <button className="bg-white text-black p-3 rounded-full hover:bg-blue-500 hover:text-white transition-all">
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-12 glass p-10 flex items-center gap-10 group hover:border-blue-500/30">
        <div className="w-24 h-24 bg-blue-500/10 rounded-3xl flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
            <PieChart className="w-12 h-12 text-blue-500" />
        </div>
        <div className="flex-grow">
            <h4 className="text-xl font-bold mb-2">Full Financial Analysis Ready</h4>
            <p className="text-slate-400">Download your detailed risk profile and asset allocation strategy generated by our AI.</p>
        </div>
        <button className="px-8 py-4 bg-primary rounded-2xl font-bold hover:scale-105 active:scale-95 transition-all flex items-center gap-3 shadow-lg shadow-blue-500/20">
            <motion.div animate={{ y: [0, 2, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
              <FileText className="w-5 h-5" />
            </motion.div>
            Download Report
        </button>
      </div>
    </div>
  );
};

function App() {
  const [step, setStep] = useState('landing');
  const [userProfile, setUserProfile] = useState({
    name: "Alex Johnson",
    riskProfile: "Aggressive",
    incomeRange: "$100k - $150k"
  });

  return (
    <div className="relative min-h-screen text-white bg-[#050505]">
      <div className="hero-gradient" />
      <Navbar />
      
      <AnimatePresence mode="wait">
        {step === 'landing' && (
          <Landing key="landing" onStart={() => setStep('upload')} />
        )}
        
        {step === 'upload' && (
          <DocumentUpload key="upload" onComplete={() => setStep('processing')} />
        )}

        {step === 'processing' && (
          <ProcessingAI key="processing" onComplete={() => setStep('recommendations')} />
        )}

        {step === 'recommendations' && (
          <Recommendations key="recommendations" profile={userProfile} />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
