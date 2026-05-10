import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Plane,
  MapPin,
  Calendar,
  Users,
  ArrowRight,
  TrendingUp,
  CreditCard,
  Wifi,
  Wind,
  ShieldCheck,
  Languages,
  Utensils,
  Camera,
  Navigation,
  DollarSign,
  Sun,
  Moon,
  Globe,
  Printer,
  Copy,
  ChevronRight,
  Clock,
  Route as RouteIcon,
  CheckCircle2,
  AlertTriangle,
  Hotel,
  Sparkles,
  Loader2,
  Info,
  RefreshCw
} from 'lucide-react';
import { DESTINATIONS, TRIP_STYLES, CURRENCY_INFO, type Destination, type Route } from './data';
import { generateEnhancedItinerary, type TravelPlan } from './services/plannerService';

// --- Types ---
type TripType = 'Domestic' | 'International';

interface TripDetails {
  origin: string;
  destination: string;
  startDate: string;
  endDate: string;
  travellers: number;
}

// --- Main Component ---
export default function App() {
  const [step, setStep] = React.useState(1);
  const [theme, setTheme] = React.useState<'light' | 'dark'>('light');
  const [tripDetails, setTripDetails] = React.useState<TripDetails>({
    origin: '',
    destination: '',
    startDate: '',
    endDate: '',
    travellers: 1
  });
  const [selectedStyles, setSelectedStyles] = React.useState<string[]>([]);
  const [exchangeRates, setExchangeRates] = React.useState<Record<string, number>>({});
  const [weather, setWeather] = React.useState<string>('Loading weather...');
  const [activeBudgetTier, setActiveBudgetTier] = React.useState<'min' | 'comfortable' | 'premium'>('comfortable');

  // Theme management
  React.useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Fetch Currency Rates on Load
  React.useEffect(() => {
    fetch('https://open.er-api.com/v6/latest/INR')
      .then(res => res.json())
      .then(data => setExchangeRates(data.rates))
      .catch(err => console.error('Currency API failed:', err));
  }, []);

  // Fetch Weather when destination is set
  React.useEffect(() => {
    if (step === 3 && tripDetails.destination) {
      setWeather('Loading weather...');
      fetch(`https://wttr.in/${tripDetails.destination}?format=3`)
        .then(res => res.text())
        .then(data => {
          // Prevent dumping HTML errors if API fails weirdly
          if (data.includes('<html') || data.includes('<!DOCTYPE') || data.length > 100) {
            setWeather('Conditions: Local data');
          } else {
            setWeather(data.trim());
          }
        })
        .catch(() => setWeather('Conditions: Local data'));
    }
  }, [step, tripDetails.destination]);

  const handleNextStep = () => {
    if (step < 3) setStep(step + 1);
  };

  const findDestination = (name: string): Destination => {
    // Try exact key match
    const key = Object.keys(DESTINATIONS).find(k => k.toLowerCase() === name.toLowerCase());
    if (key) return DESTINATIONS[key];

    // Try name, language or highlights match
    const found = Object.values(DESTINATIONS).find(d => 
      d.name.toLowerCase().includes(name.toLowerCase()) ||
      (d.language && d.language.toLowerCase().includes(name.toLowerCase())) ||
      d.highlights.some(h => h.toLowerCase().includes(name.toLowerCase()))
    );
    if (found) return found;

    // Generic Fallback
    return {
      name: name,
      type: 'domestic',
      currency: 'INR',
      tripStyles: ["General"],
      routes: {
        fastest: { mode: "Flight", time: "3.5h", costRange: "₹5,000 - ₹12,000", comfort: 4, note: "Modern direct connectivity.", steps: ["Origin", "Hub", name] },
        cheapest: { mode: "Express Train/Bus", time: "18h", costRange: "₹1,200 - ₹2,500", comfort: 2, note: "Best value for long distance.", steps: ["Origin", "Junction", name] },
        scenic: { mode: "Road Trip", time: "12h", costRange: "₹4,000 - ₹6,000", comfort: 3, note: "Enjoy the landscape at your own pace.", steps: ["Origin", "Scenic Stops", name] }
      },
      budget: {
        transport: { min: 3000, comfortable: 7000, premium: 15000 },
        accommodation: { min: 1000, comfortable: 4000, premium: 10000 },
        food: { min: 500, comfortable: 1500, premium: 4000 },
        activities: [
          { name: "Local Sightseeing", cost: 1500 },
          { name: "Cultural Tour", cost: 2000 },
          { name: "Market Experience", cost: 500 }
        ],
        localTransport: { min: 400, comfortable: 1200, premium: 3000 }
      },
      highlights: ["Local Landmarks", "Historic Center", "Natural Parks"],
      foods: ["Local Street Food", "Regional Specialty"],
      bestSeason: "Oct to Mar",
      language: "Local Language",
      safetyRating: 4,
      weatherCity: name
    };
  };

  const currentDestData = findDestination(tripDetails.destination);

  // Dynamic Styles based on destination
  const recommendedStyles = TRIP_STYLES.filter(s => 
    currentDestData.tripStyles.includes(s.title) || 
    currentDestData.tripStyles.some(ts => ts.includes(s.title))
  );
  
  const otherStyles = TRIP_STYLES.filter(s => !recommendedStyles.find(rs => rs.id === s.id));
  
  const availableStyles = [...recommendedStyles, ...otherStyles];

  return (
    <div className={`${theme === 'dark' ? 'dark' : ''} min-h-screen bg-[#F9F9F8] dark:bg-slate-950 transition-colors duration-300 relative overflow-x-hidden`}>
      <div className="absolute inset-0 bg-grid-slate-200 [mask-image:linear-gradient(to_bottom,white,transparent)] -z-10 pointer-events-none" />
      <div className="text-slate-900 dark:text-slate-100 font-sans min-h-screen relative z-10">
        {/* --- Global Header --- */}
        <header className="p-4 md:p-6 flex justify-between items-center max-w-7xl mx-auto w-full">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setStep(1)}>
            <Plane className="w-8 h-8 text-blue-600 dark:text-blue-400 rotate-[-45deg] drop-shadow-sm" />
            <span className="text-2xl font-display font-bold tracking-tight">TripWise</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 shadow-sm border border-slate-200 dark:border-slate-700 hover:scale-110 transition-transform flex items-center justify-center"
              aria-label="Toggle Theme"
            >
              {theme === 'light' ? <Moon className="w-5 h-5 text-slate-700" /> : <Sun className="w-5 h-5 text-yellow-500" />}
            </button>
          </div>
        </header>

        <div className="max-w-4xl mx-auto px-4 mb-16">
          <div className="flex items-center justify-between relative">
            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-slate-200 dark:bg-slate-800 -translate-y-1/2 -z-10" />
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`w-14 h-14 rounded-full flex items-center justify-center font-display font-bold transition-all duration-700 border-2 ${
                  step >= s
                    ? 'bg-blue-600 border-blue-600 text-white scale-110 shadow-2xl shadow-blue-500/40'
                    : 'bg-[#F9F9F8] dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-400'
                }`}
              >
                {step > s ? <CheckCircle2 className="w-7 h-7" /> : s}
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] px-2">
            <span className={step >= 1 ? 'text-blue-600' : ''}>Exploration</span>
            <span className={step >= 2 ? 'text-blue-600' : ''}>Selection</span>
            <span className={step >= 3 ? 'text-blue-600' : ''}>Itinerary</span>
          </div>
        </div>

        <main className="max-w-6xl mx-auto px-4 pb-20 overflow-hidden">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <Step1Home
                key="step1"
                data={tripDetails}
                setData={setTripDetails}
                onNext={handleNextStep}
                theme={theme}
              />
            )}
            {step === 2 && (
              <Step2Style
                key="step2"
                selected={selectedStyles}
                setSelected={setSelectedStyles}
                onNext={handleNextStep}
                availableStyles={availableStyles}
                recommendedStyles={recommendedStyles}
                destinationName={currentDestData.name}
              />
            )}
            {step === 3 && (
              <Step3Dashboard
                key="step3"
                trip={tripDetails}
                styles={selectedStyles}
                destData={currentDestData}
                rates={exchangeRates}
                weather={weather}
                activeTier={activeBudgetTier}
                setActiveTier={setActiveBudgetTier}
              />
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

// --- STEP 1: HOME ---
interface Step1Props { 
  data: TripDetails; 
  setData: any; 
  onNext: () => void; 
  theme: string;
  key?: React.Key; 
}

function Step1Home({ data, setData, onNext, theme }: Step1Props) {
  const isFormValid = !!(data.origin && data.destination && data.startDate && data.endDate);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col items-center"
    >
      <div className="text-center mb-16 space-y-6">
        <h1 className="text-6xl md:text-8xl font-display font-extrabold text-slate-900 dark:text-white leading-[0.9] tracking-tighter">
          Plan smarter.<br />Travel <span className="text-blue-600 dark:text-blue-400 italic">better.</span>
        </h1>
        <p className="text-xl text-slate-500 dark:text-slate-400 max-w-lg mx-auto font-medium">
          The artisanal way to craft your next journey.
        </p>
      </div>

      <div className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-[48px] p-8 md:p-12 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] dark:shadow-blue-900/10 border border-slate-100 dark:border-slate-800 relative z-10">
        <div className="absolute -top-6 -right-6 w-24 h-24 bg-blue-600 rounded-3xl rotate-12 -z-10 blur-2xl opacity-10" />
        
        <h2 className="text-xs font-black mb-10 text-slate-400 uppercase tracking-[0.3em] flex items-center gap-3">
          <div className="w-8 h-[1px] bg-slate-200" />
          Trip Parameters
        </h2>

        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Starting From</label>
              <input
                type="text"
                placeholder="e.g. Delhi, Mumbai"
                value={data.origin}
                onChange={(e) => setData({ ...data, origin: e.target.value })}
                className="w-full px-6 py-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Destination</label>
              <input
                type="text"
                placeholder="e.g. Japan, France"
                value={data.destination}
                onChange={(e) => setData({ ...data, destination: e.target.value })}
                className="w-full px-6 py-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Arrival Date</label>
              <div className="relative group">
                <input
                  type="date"
                  value={data.startDate}
                  onChange={(e) => setData({ ...data, startDate: e.target.value })}
                  className="w-full px-6 py-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50 focus:ring-2 focus:ring-blue-500 outline-none transition-all font-medium text-slate-900 dark:text-white"
                  style={{ colorScheme: theme === 'dark' ? 'dark' : 'light' }}
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Departure Date</label>
              <div className="relative group">
                <input
                  type="date"
                  value={data.endDate}
                  onChange={(e) => setData({ ...data, endDate: e.target.value })}
                  className="w-full px-6 py-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50 focus:ring-2 focus:ring-blue-500 outline-none transition-all font-medium text-slate-900 dark:text-white"
                  style={{ colorScheme: theme === 'dark' ? 'dark' : 'light' }}
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Travellers</label>
            <div className="relative">
              <Users className="absolute left-6 top-4.5 w-4 h-4 text-slate-400" />
              <input
                type="number"
                min="1"
                value={data.travellers}
                onChange={(e) => setData({ ...data, travellers: parseInt(e.target.value) || 1 })}
                className="w-full pl-14 pr-6 py-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
            </div>
          </div>

          <button
            onClick={onNext}
            disabled={!isFormValid}
            className={`w-full py-5 rounded-2xl flex items-center justify-center gap-2 text-xl font-black transition-all ${
              isFormValid
                ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-xl shadow-blue-500/20 active:scale-95'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
            }`}
          >
            Create My Trip <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

// --- STEP 2: STYLE ---
interface Step2Props { 
  selected: string[]; 
  setSelected: any; 
  onNext: () => void; 
  availableStyles: any[];
  recommendedStyles: any[];
  destinationName: string;
  key?: React.Key; 
}
function Step2Style({ selected, setSelected, onNext, availableStyles, recommendedStyles, destinationName }: Step2Props) {
  const toggleStyle = (styleId: string) => {
    setSelected((prev: string[]) => 
      prev.includes(styleId) ? prev.filter(s => s !== styleId) : [...prev, styleId]
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      className="flex flex-col items-center"
    >
      <div className="text-center mb-10 max-w-xl">
        <h2 className="text-4xl md:text-5xl font-display font-extrabold mb-4 text-slate-900 dark:text-white leading-[1.1] tracking-tight">
          How do you want to feel in <span className="text-blue-600 dark:text-blue-400">{destinationName}</span>?
        </h2>
        <p className="text-slate-500 dark:text-slate-400 font-medium">Select one or more vibes for your trip.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl">
        {availableStyles.map((style) => (
          <motion.div
            key={style.id}
            whileHover={{ y: -8, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => toggleStyle(style.title)}
            className={`cursor-pointer p-10 rounded-[48px] border-[1px] transition-all duration-500 relative group overflow-hidden ${
              selected.includes(style.title)
                ? 'bg-blue-600 text-white shadow-[0_20px_50px_rgba(37,99,235,0.3)] border-blue-600'
                : recommendedStyles.find(rs => rs.id === style.id)
                  ? 'bg-white dark:bg-slate-900 border-blue-100 dark:border-blue-900 shadow-lg shadow-blue-500/5 hover:border-blue-300'
                  : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 hover:shadow-xl'
            }`}
          >
            {recommendedStyles.find(rs => rs.id === style.id) && !selected.includes(style.title) && (
              <div className="absolute top-6 left-10 flex items-center gap-1.5 px-3 py-1 bg-blue-50 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 rounded-full border border-blue-100 dark:border-blue-800/50">
                <Sparkles className="w-3 h-3" />
                <span className="text-[8px] font-black uppercase tracking-widest">Recommended</span>
              </div>
            )}
            <div className={`text-6xl mb-6 group-hover:rotate-12 transition-transform duration-500 origin-bottom-left ${recommendedStyles.find(rs => rs.id === style.id) && !selected.includes(style.title) ? 'mt-4' : ''}`}>
              {style.emoji}
            </div>
            <h3 className="text-2xl font-display font-bold mb-3">{style.title}</h3>
            <p className={`text-sm leading-relaxed mb-6 font-medium ${selected.includes(style.title) ? 'text-white/80' : 'text-slate-500'}`}>{style.desc}</p>
            <div className={`flex items-center gap-2 text-[10px] uppercase font-black tracking-[0.2em] ${selected.includes(style.title) ? 'text-white/60' : 'text-blue-600'}`}>
              <Navigation className="w-3 h-3" />
              {style.locations}
            </div>

            {selected.includes(style.title) && (
              <div className="absolute top-4 right-4 text-white">
                <CheckCircle2 className="w-7 h-7 fill-white text-blue-600" />
              </div>
            )}
          </motion.div>
        ))}
      </div>

      <button
        onClick={onNext}
        disabled={selected.length === 0}
        className={`mt-16 px-20 py-6 rounded-full flex items-center justify-center gap-4 text-xl font-display font-bold transition-all ${
          selected.length > 0
            ? 'bg-slate-900 dark:bg-white text-white dark:text-black shadow-[0_20px_40px_rgba(0,0,0,0.2)] hover:scale-105 active:scale-95'
            : 'bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
        }`}
      >
        Finalize Itinerary <ArrowRight className="w-6 h-6" />
      </button>
    </motion.div>
  );
}

// --- STEP 3: DASHBOARD ---
interface Step3Props {
  trip: TripDetails;
  styles: string[];
  destData: Destination;
  rates: Record<string, number>;
  weather: string;
  activeTier: 'min' | 'comfortable' | 'premium';
  setActiveTier: any;
  key?: React.Key;
}
function Step3Dashboard({ trip, styles, destData, rates, weather, activeTier: _manualTier, setActiveTier: _setManualTier }: Step3Props) {
  const [aiPlan, setAiPlan] = React.useState<TravelPlan | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [userBudget, setUserBudget] = React.useState<string>('');
  const [budgetText, setBudgetText] = React.useState<string>('');
  const [showReplanPrompt, setShowReplanPrompt] = React.useState(false);

  const currencyInfo = React.useMemo(() => {
    const info = CURRENCY_INFO[destData.name] || (destData.currency ? { code: destData.currency, tip: "Check local customs.", atmTip: "Standard ATMs available.", usage: "Mixed" } : null);
    if (info && info.code === 'INR') return null;
    return info;
  }, [destData.name, destData.currency]);
  
  const activeTier = 'comfortable';

  // Calculate Duration
  const duration = React.useMemo(() => {
    if (!trip.startDate || !trip.endDate) return 3;
    const start = new Date(trip.startDate);
    const end = new Date(trip.endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    return Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1);
  }, [trip.startDate, trip.endDate]);

  const absMinRequirement = React.useMemo(() => (
    destData.budget.transport.min +
    (destData.budget.accommodation.min * duration) +
    (destData.budget.food.min * duration) +
    (destData.budget.localTransport.min * duration)
  ) * trip.travellers, [destData, duration, trip.travellers]);

  const totalRequirement = React.useMemo(() => {
    const budgetNum = parseFloat(userBudget) || 0;
    if (budgetNum > 0) return budgetNum;

    return (
      destData.budget.transport[activeTier] +
      (destData.budget.accommodation[activeTier] * duration) +
      (destData.budget.food[activeTier] * duration) +
      (destData.budget.localTransport[activeTier] * duration)
    ) * trip.travellers;
  }, [destData, duration, trip.travellers, activeTier, userBudget]);

  const fetchPlan = async (withBudget?: string) => {
    try {
      setLoading(true);
      setError(null);
      const plan = await generateEnhancedItinerary(
        destData.name,
        trip.startDate,
        trip.endDate,
        styles,
        trip.origin,
        withBudget
      );
      setAiPlan(plan);
    } catch (err) {
      console.error(err);
      setError("Failed to generate AI itinerary.");
    } finally {
      setLoading(false);
    }
  };

  // Handle Budget Entry
  const handleBudgetSubmit = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      const budgetNum = parseFloat(budgetText) || 0;
      if (budgetNum >= absMinRequirement) {
        setUserBudget(budgetText);
        setShowReplanPrompt(true);
      } else if (budgetNum > 0) {
        setUserBudget(budgetText);
        setShowReplanPrompt(false);
      }
    }
  };

  const handleReplanConfirm = () => {
    setShowReplanPrompt(false);
    fetchPlan(userBudget);
  };

  const handleStayOnPlan = () => {
    setShowReplanPrompt(false);
  };

  // Fetch AI Plan initially
  React.useEffect(() => {
    fetchPlan();
  }, [destData.name, trip.startDate, trip.endDate, styles, trip.origin]);

  const exchangeRate = currencyInfo && rates && rates[currencyInfo.code] ? rates[currencyInfo.code] : null;

  const formatDate = (dateStr: string) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6">
        <div className="relative">
          <Loader2 className="w-16 h-16 text-blue-600 animate-spin" />
          <Sparkles className="absolute -top-2 -right-2 w-6 h-6 text-yellow-400 animate-pulse" />
        </div>
        <div className="text-center animate-pulse">
          <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-2">Curating your adventure...</h2>
          <p className="text-slate-500 font-medium max-w-sm mx-auto">Researching local events, {styles.join(", ")} vibes and traditional festivals in {destData.name}.</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-8 text-center px-4">
        <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto">
          <AlertTriangle className="w-10 h-10 text-red-600" />
        </div>
        <div>
          <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-2">Oops! Something went wrong</h2>
          <p className="text-slate-500 max-w-md mx-auto font-medium">{error}</p>
        </div>
        <button 
          onClick={() => fetchPlan(userBudget)}
          className="px-10 py-4 bg-blue-600 text-white rounded-2xl font-black hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/20 active:scale-95"
        >
          Retry Exploration
        </button>
      </div>
    );
  }

  const budgetNum = parseFloat(userBudget) || 0;
  const isBudgetTooLow = budgetNum > 0 && budgetNum < absMinRequirement;
  const isBudgetSufficient = budgetNum >= totalRequirement;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="space-y-10"
    >
      {/* Re-plan Prompt Overlay */}
      {showReplanPrompt && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white dark:bg-slate-900 p-10 rounded-[48px] max-w-lg w-full text-center space-y-6 shadow-2xl border border-blue-200 dark:border-blue-900/30"
          >
            <div className="w-20 h-20 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto">
              <Sparkles className="w-10 h-10 text-blue-600" />
            </div>
            <h2 className="text-4xl font-black text-slate-900 dark:text-white leading-tight">Personalize Your Trip?</h2>
            <p className="text-slate-500 dark:text-slate-400 font-medium">
              You've set a budget of <span className="text-blue-600 font-black">₹{parseFloat(userBudget).toLocaleString()}</span>. 
              Would you like us to re-plan your entire day-by-day itinerary to perfectly fit this budget?
            </p>
            <div className="pt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
               <button 
                onClick={handleReplanConfirm}
                className="py-4 bg-blue-600 text-white rounded-2xl font-black hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20"
              >
                Yes, Re-plan!
              </button>
              <button 
                onClick={handleStayOnPlan}
                className="py-4 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-2xl font-black hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
              >
                No, Stay with this plan
              </button>
            </div>
          </motion.div>
        </div>
      )}
      {/* Insufficient Budget Overlay */}
      {isBudgetTooLow && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white dark:bg-slate-900 p-10 rounded-[48px] max-w-lg w-full text-center space-y-6 shadow-2xl border border-red-200 dark:border-red-900/30"
          >
            <div className="w-20 h-20 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto">
              <AlertTriangle className="w-10 h-10 text-red-600" />
            </div>
            <h2 className="text-4xl font-black text-slate-900 dark:text-white">Budget Too Low</h2>
            <p className="text-slate-500 dark:text-slate-400 font-medium">
              We've calculated that the absolute minimum requirement for this trip (including basic transport, food, and stay) is 
              <span className="text-red-600 font-black px-2">₹{absMinRequirement.toLocaleString()}</span>.
            </p>
            <p className="text-sm text-slate-400">
              Your budget of ₹{budgetNum.toLocaleString()} isn't enough to cover the essentials for {trip.travellers} people for {duration} days in {destData.name}.
            </p>
            <div className="pt-6 space-y-3">
               <button 
                onClick={() => setUserBudget('')}
                className="w-full py-4 bg-red-600 text-white rounded-2xl font-black hover:bg-red-700 transition-all shadow-xl shadow-red-600/20"
              >
                Adjust My Budget
              </button>
              <button 
                onClick={() => window.location.reload()}
                className="w-full py-4 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-2xl font-black hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
              >
                Change Destination
              </button>
            </div>
          </motion.div>
        </div>
      )}
      {/* Header Snippet */}
      <div className="bg-white dark:bg-slate-900 p-8 md:p-14 rounded-[56px] border border-slate-100 dark:border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-10 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.05)] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl -mr-32 -mt-32" />
        <div className="space-y-6 relative z-10">
          <div className="flex items-center gap-3">
            <div className="flex gap-2">
              {styles.map(s => (
                <span key={s} className="px-4 py-2 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-[10px] font-black uppercase tracking-[0.25em] rounded-full">
                  {s}
                </span>
              ))}
            </div>
          </div>
          <h2 className="text-6xl md:text-8xl font-display font-extrabold tracking-tight text-slate-900 dark:text-white leading-[0.8] mb-2">
            {destData.name}
          </h2>
          <div className="flex flex-wrap items-center gap-8 text-slate-500 font-medium pt-2">
            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-blue-600/50" /> 
              <span className="text-slate-900 dark:text-slate-100 font-bold">{formatDate(trip.startDate)} — {formatDate(trip.endDate)}</span>
              <span className="text-xs bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded font-black">{duration} DAYS</span>
            </div>
            <div className="flex items-center gap-3">
              <Users className="w-5 h-5 text-blue-600/50" /> 
              <span className="text-slate-900 dark:text-slate-100 font-bold">{trip.travellers} Person(s)</span>
            </div>
            <div className="flex items-center gap-3 bg-emerald-50 dark:bg-emerald-900/20 px-4 py-2 rounded-2xl text-emerald-600 text-sm font-bold">
              <Wind className="w-4 h-4" /> {weather}
            </div>
          </div>
        </div>

        <div className="flex gap-4 relative z-10">
          <button onClick={() => window.print()} className="p-5 rounded-3xl bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 transition-all active:scale-90">
            <Printer className="w-7 h-7 text-slate-400" />
          </button>
          <button className="flex items-center gap-3 px-10 py-5 bg-slate-900 dark:bg-white text-white dark:text-black rounded-3xl font-display font-bold shadow-2xl hover:bg-blue-600 dark:hover:bg-blue-50 hover:text-white dark:hover:text-blue-600 transition-all active:scale-95">
            <Copy className="w-5 h-5" /> Share Full Itinerary
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Main Content */}
        <div className="lg:col-span-8 space-y-12">
          
          {/* DAILY ITINERARY */}
          <section className="space-y-10">
            <div className="flex items-center justify-between">
              <h3 className="text-4xl font-display font-extrabold tracking-tight flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/30">
                  <Sparkles className="w-6 h-6" />
                </div>
                The Curator's Choice
              </h3>
            </div>

            <div className="space-y-12 relative ml-6 border-l-[1px] border-slate-200 dark:border-slate-800 pl-10">
              {aiPlan && aiPlan.days && aiPlan.days.length > 0 ? aiPlan.days.map((day) => (
                <div key={day.day} className="relative group">
                   <div className="absolute -left-[53px] top-0 w-6 h-6 rounded-full bg-blue-600 border-[6px] border-[#F9F9F8] dark:border-slate-950 group-hover:scale-125 transition-transform duration-500 shadow-xl" />
                   <div className="bg-white dark:bg-slate-900 p-10 rounded-[56px] border border-slate-100 dark:border-slate-800 shadow-[0_16px_48px_-12px_rgba(0,0,0,0.03)] hover:shadow-2xl hover:border-blue-200/50 transition-all duration-500">
                      <div className="flex justify-between items-center mb-10">
                        <div className="space-y-1">
                          <h4 className="text-4xl font-display font-bold text-slate-900 dark:text-white">Day {day.day}</h4>
                          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">{day.date}</span>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {day.activities.map((act, idx) => (
                          <div key={idx} className="space-y-3 p-6 bg-slate-50/50 dark:bg-slate-800/30 rounded-[32px] border border-transparent hover:border-slate-200 transition-all group/act">
                             <div className="flex items-center justify-between">
                               <span className={`text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${
                                 act.time === 'Morning' ? 'bg-amber-100 text-amber-700' :
                                 act.time === 'Afternoon' ? 'bg-blue-100 text-blue-700' :
                                 act.time === 'Evening' ? 'bg-purple-100 text-purple-700' :
                                 'bg-slate-900 text-white'
                               }`}>
                                 {act.time}
                               </span>
                               {act.isEvent && (
                                 <span className="flex items-center gap-1 text-[8px] font-black bg-yellow-400 text-black px-2 py-0.5 rounded-full uppercase">
                                   <Sparkles className="w-2.5 h-2.5" /> {act.eventType}
                                 </span>
                               )}
                             </div>
                             <h5 className="text-lg font-display font-bold text-slate-900 dark:text-white group-hover/act:text-blue-600 transition-colors">{act.place}</h5>
                             <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                               {act.description}
                             </p>
                          </div>
                        ))}
                      </div>

                      <div className="mt-10 pt-8 border-t border-slate-50 dark:border-slate-800">
                        <div className="flex items-start gap-4 bg-blue-50 dark:bg-blue-900/10 p-6 rounded-[32px]">
                           <div className="p-3 bg-white dark:bg-slate-800 rounded-2xl shadow-sm">
                             <Info className="w-5 h-5 text-blue-600" />
                           </div>
                           <div className="space-y-1">
                             <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Local Insight</p>
                             <p className="text-sm font-medium text-slate-600 dark:text-slate-300 leading-relaxed">{day.localTip}</p>
                           </div>
                        </div>
                      </div>
                   </div>
                </div>
              )) : (
                <div className="p-20 bg-slate-50 dark:bg-slate-800/50 rounded-[40px] border border-dashed border-slate-200 dark:border-slate-700 text-center text-slate-400 font-medium">
                  <Loader2 className="w-10 h-10 text-blue-600/20 mx-auto mb-4" />
                  We couldn't generate a specific plan. Please try different styles or adjust your destination.
                </div>
              )}
            </div>
          </section>

          {/* MUST VISIT PLACES */}
          <section className="bg-white dark:bg-slate-900 p-12 rounded-[56px] border border-slate-100 dark:border-slate-800 shadow-[0_16px_48px_-12px_rgba(0,0,0,0.03)]">
            <h3 className="text-3xl font-display font-extrabold tracking-tight flex items-center gap-4 mb-10">
              <div className="p-3 bg-blue-50 dark:bg-blue-900/30 rounded-2xl">
                <Camera className="w-7 h-7 text-blue-600" />
              </div>
              Iconic Discoveries
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {(aiPlan?.mustVisitPlaces || []).map((place, idx) => (
                <div key={idx} className="p-8 bg-slate-50/50 dark:bg-slate-800/30 rounded-[32px] border border-transparent hover:border-blue-100 transition-all group">
                  <h4 className="font-display font-bold text-xl mb-3 text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors uppercase tracking-tight">{place.name}</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium">{place.why}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ACCOMMODATION RECOMMENDATION */}
          <section className="bg-white dark:bg-slate-900 p-12 rounded-[56px] border border-slate-100 dark:border-slate-800 shadow-[0_16px_48px_-12px_rgba(0,0,0,0.03)]">
            <h3 className="text-3xl font-display font-extrabold tracking-tight flex items-center gap-4 mb-10">
              <div className="p-3 bg-emerald-50 dark:bg-emerald-900/30 rounded-2xl">
                <Hotel className="w-7 h-7 text-emerald-600" />
              </div>
              Curated Stays
            </h3>
            {destData.accommodations ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-slate-900">
                 {Object.entries(destData.accommodations).map(([tier, acc]) => (
                   <div key={tier} className={`p-8 rounded-[40px] border-[1px] transition-all duration-500 flex flex-col justify-between ${tier === activeTier ? 'bg-emerald-50/20 border-emerald-500 scale-105 shadow-2xl shadow-emerald-500/10' : 'bg-white/50 opacity-40 border-slate-100 grayscale hover:opacity-100 hover:grayscale-0'}`}>
                      <div className="space-y-6">
                        <div className="flex justify-between items-start">
                          <div className="p-3 bg-emerald-600/5 rounded-2xl text-emerald-600">
                             <Hotel className="w-6 h-6" />
                          </div>
                          <span className="text-[9px] font-black uppercase tracking-widest bg-emerald-600 text-white px-3 py-1.5 rounded-full">{tier}</span>
                        </div>
                        <div>
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{acc.type}</p>
                          <h4 className="text-xl font-display font-bold text-slate-900 dark:text-white leading-tight">{acc.name}</h4>
                        </div>
                      </div>
                      <div className="pt-6 mt-6 border-t border-slate-100 flex items-end justify-between">
                        <div>
                           <span className="text-emerald-600 font-display font-bold text-2xl">{acc.price}</span>
                           <p className="text-[10px] uppercase font-black tracking-widest opacity-40">Per Night</p>
                        </div>
                        <ArrowRight className="w-5 h-5 text-slate-200" />
                      </div>
                   </div>
                 ))}
              </div>
            ) : (
              <p className="text-slate-400 italic">Finding best stays matches for your budget in {destData.name}...</p>
            )}
          </section>

          {/* AI CULTURAL INSIGHTS */}
          <section className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/10 dark:to-indigo-900/10 p-12 rounded-[56px] border border-blue-100/50 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Sun className="w-32 h-32 text-blue-600" />
            </div>
            <h3 className="text-2xl font-display font-bold flex items-center gap-3 text-blue-900 dark:text-blue-300 mb-6 uppercase tracking-tight">
              Explorer's Lore
            </h3>
            <p className="text-xl text-blue-900/80 dark:text-blue-200/80 font-medium leading-relaxed italic pr-12">
              "{aiPlan?.culturalInsights}"
            </p>
          </section>

        </div>

        {/* Right Sidebar - Budget Focus */}
        <div className="lg:col-span-4 space-y-10">
          
          {/* PERSONALIZED BUDGET BOX */}
          <section className="bg-slate-900 dark:bg-white p-12 rounded-[56px] text-white dark:text-slate-900 shadow-2xl relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl -mr-16 -mt-16" />
             
             <h3 className="text-xl font-display font-bold mb-10 flex items-center gap-3">
                <div className="p-2 bg-emerald-400/20 rounded-xl">
                  <DollarSign className="w-5 h-5 text-emerald-400" />
                </div>
                Budget Strategy
             </h3>

             <div className="space-y-10">
                <div className="bg-white/5 dark:bg-slate-100 p-8 rounded-[32px] border border-white/10 dark:border-slate-200">
                   <label className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-400 mb-3 block">Personal Budget Allocation (₹)</label>
                   <div className="relative">
                      <span className="absolute left-0 top-1/2 -translate-y-1/2 text-2xl font-display font-bold text-emerald-400">₹</span>
                      <input 
                        type="number"
                        placeholder="e.g. 50000"
                        value={budgetText}
                        onChange={(e) => setBudgetText(e.target.value)}
                        onKeyDown={handleBudgetSubmit}
                        className="w-full pl-8 bg-transparent border-none text-4xl font-display font-bold focus:ring-0 outline-none placeholder:text-slate-700 dark:placeholder:text-slate-300"
                      />
                   </div>
                   <p className="text-[10px] text-slate-500 mt-4 font-bold flex items-center gap-2">
                     <Clock className="w-3 h-3" /> Press ENTER to recalculate itinerary
                   </p>
                </div>

                <div className="space-y-1">
                   <span className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-400">{userBudget ? 'Your Allocation' : 'Total Estimation'}</span>
                   <div className="text-6xl font-display font-bold tracking-tighter">
                      ₹{totalRequirement.toLocaleString()}
                   </div>
                   <p className="text-xs mt-4 opacity-50 font-medium">
                     {userBudget ? `Optimizing for your ₹${totalRequirement.toLocaleString()} budget.` : `Standard ${duration}-day journey for ${trip.travellers} guests.`}
                   </p>
                </div>

                <div className="space-y-4">
                   <div className={`flex justify-between items-center p-4 rounded-2xl italic ${
                     budgetNum === 0 ? 'bg-slate-800 dark:bg-slate-100' :
                     isBudgetSufficient ? 'bg-emerald-900/30 text-emerald-400' :
                     'bg-orange-900/30 text-orange-400'
                   }`}>
                      <span className="text-sm font-bold">Trip Status:</span>
                      {budgetNum === 0 ? (
                        <span className="text-slate-400 font-black">SET YOUR BUDGET</span>
                      ) : isBudgetSufficient ? (
                        <span className="font-black flex items-center gap-1"><CheckCircle2 className="w-4 h-4" /> FULLY FUNDED</span>
                      ) : (
                        <span className="font-black flex items-center gap-1"><AlertTriangle className="w-4 h-4" /> REFINING TIER</span>
                      )}
                   </div>
                </div>

                {currencyInfo && (
                  <div className="pt-8 border-t border-white/10 dark:border-slate-100/10">
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-6 block font-display">Foreign Exchange Guide</span>
                    
                    <div className="bg-white/5 dark:bg-slate-50/50 p-6 rounded-[32px] border border-white/5 dark:border-slate-200/50 mb-4">
                       <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-bold text-slate-400">Current Rate</span>
                          <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center">
                             <RefreshCw className={`w-4 h-4 text-blue-400 ${!exchangeRate ? 'animate-spin' : ''}`} />
                          </div>
                       </div>
                       <div className="text-3xl font-display font-bold text-white dark:text-slate-900">
                          {exchangeRate ? (
                            <>1 INR = <span className="text-blue-400">{exchangeRate.toFixed(2)}</span> {currencyInfo.code}</>
                          ) : (
                            <span className="text-slate-600 dark:text-slate-300 text-lg">Fetching live rates...</span>
                          )}
                       </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3">
                       <div className="p-4 bg-white/5 dark:bg-slate-50/50 rounded-2xl border border-white/5 dark:border-slate-200/50">
                          <p className="text-[9px] font-black uppercase tracking-widest text-slate-500 mb-1">Atm Tip</p>
                          <p className="text-[11px] font-medium leading-tight">{currencyInfo.atmTip}</p>
                       </div>
                       <div className="p-4 bg-white/5 dark:bg-slate-50/50 rounded-2xl border border-white/5 dark:border-slate-200/50">
                          <p className="text-[9px] font-black uppercase tracking-widest text-slate-500 mb-1">Usage</p>
                          <p className="text-[11px] font-medium leading-tight">{currencyInfo.usage}</p>
                       </div>
                    </div>
                    
                    <div className="mt-4 p-4 flex gap-3 items-start bg-blue-500/5 dark:bg-blue-900/5 rounded-2xl border border-blue-500/10">
                       <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                       <p className="text-[11px] opacity-70 leading-relaxed font-medium">{currencyInfo.tip}</p>
                    </div>
                  </div>
                )}
             </div>
          </section>

          {/* QUICK FACTS */}
          <section className="bg-white dark:bg-slate-900 p-10 rounded-[48px] border border-slate-100 dark:border-slate-800 space-y-8">
             <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Must Try Cuisine</span>
                <div className="flex flex-wrap gap-2 mt-4">
                   {destData.foods.map(f => (
                     <span key={f} className="px-4 py-2 bg-slate-50 dark:bg-slate-800 rounded-2xl text-xs font-black shadow-sm">{f}</span>
                   ))}
                </div>
             </div>

             <div className="pt-8 border-t border-slate-100 dark:border-slate-800">
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-4">Safety & Language</span>
                <div className="space-y-4">
                   <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600">
                         <Languages className="w-5 h-5" />
                      </div>
                      <div>
                         <p className="text-xs font-bold text-slate-400">Speaks</p>
                         <p className="font-black text-slate-900 dark:text-white leading-tight">{destData.language}</p>
                      </div>
                   </div>
                   <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center text-emerald-600">
                         <ShieldCheck className="w-5 h-5" />
                      </div>
                      <div>
                         <p className="text-xs font-bold text-slate-400">Safety</p>
                         <p className="font-black text-slate-900 dark:text-white leading-tight">{destData.safetyRating}/5 World Standard</p>
                      </div>
                   </div>
                </div>
             </div>
          </section>
        </div>
      </div>
    </motion.div>
  );
}
// --- Helper Components ---
function RouteCard({ title, icon, route, color }: { title: string; icon: React.ReactNode; route: Route; color: string }) {
  const colorMap: Record<string, string> = {
    blue: 'border-blue-100 dark:border-blue-900 bg-blue-50/50 dark:bg-blue-900/10 text-blue-600',
    emerald: 'border-emerald-100 dark:border-emerald-900 bg-emerald-50/50 dark:bg-emerald-900/10 text-emerald-600',
    amber: 'border-amber-100 dark:border-amber-900 bg-amber-50/50 dark:bg-amber-900/10 text-amber-600',
  };

  return (
    <div className={`p-4 rounded-[24px] border transition-all hover:scale-105 duration-300 ${colorMap[color]}`}>
      <div className="flex items-center gap-2 font-bold text-xs uppercase mb-3">
        {icon} {title}
      </div>
      <div className="text-lg font-black text-slate-900 dark:text-white mb-1 leading-tight">{route.mode}</div>
      <div className="flex items-center gap-3 text-sm font-medium mb-4 opacity-70">
        <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {route.time}</span>
        <span>&bull;</span>
        <span>{route.costRange}</span>
      </div>

      <div className="relative pl-4 space-y-4 pt-2">
        <div className="absolute left-[5px] top-4 bottom-4 w-0.5 bg-slate-200 dark:bg-slate-700/50" />
        {route.steps.map((s, i) => (
          <div key={i} className="flex items-center gap-3 relative">
            <div className={`w-2.5 h-2.5 rounded-full z-10 ${i === 0 || i === route.steps.length - 1 ? 'bg-blue-500' : 'bg-slate-300 dark:bg-slate-600'}`} />
            <span className="text-[11px] font-bold text-slate-600 dark:text-slate-400">{s}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function BudgetItem({ label, amount, total }: { label: string; amount: number; total: number }) {
  const percentage = (amount / total) * 100;

  return (
    <div className="space-y-1.5">
      <div className="flex justify-between text-xs font-bold uppercase text-slate-500">
        <span>{label}</span>
        <span>₹{amount.toLocaleString()}</span>
      </div>
      <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="h-full bg-blue-600 rounded-full"
        />
      </div>
    </div>
  );
}
