import { Link } from "react-router-dom";
import { Leaf, BarChart2, Lightbulb, Activity, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "../components/ui/Button";

export default function LandingPage() {
  return (
    <div className="light h-[100dvh] w-full bg-slate-50 font-sans selection:bg-primary/20 text-gray-900 overflow-hidden flex flex-col relative">
      {/* Decorative Background */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-teal-400/20 rounded-full blur-[120px]"></div>
      </div>

      {/* Navbar for Landing */}
      <nav className="w-full z-50 flex-none h-16 md:h-20 bg-white/40 backdrop-blur-md border-b border-white/50 shadow-sm relative">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 h-full flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 md:p-2 bg-gradient-to-br from-primary to-teal-500 rounded-lg md:rounded-xl shadow-md text-white">
              <Leaf className="h-5 w-5 md:h-6 md:w-6" />
            </div>
            <span className="text-lg md:text-xl font-heading font-bold text-gray-900 tracking-tight">EcoTrack</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium">
            <span className="text-gray-500">Live sustainably, track easily.</span>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors hidden sm:block">Log in</Link>
            <Link to="/signup">
              <Button size="sm" className="shadow-lg shadow-primary/25 rounded-full px-5 text-sm">Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-16 relative z-10 py-4 sm:py-6 overflow-hidden">
        
        {/* Text Content */}
        <div className="flex-1 text-center lg:text-left flex flex-col justify-center items-center lg:items-start max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 sm:py-1.5 rounded-full bg-white/80 border border-teal-100 shadow-sm text-teal-700 text-[10px] sm:text-xs font-bold mb-4 sm:mb-6 animate-in fade-in slide-in-from-bottom-4 duration-500 uppercase tracking-wide">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
            </span>
            <span>Your Personal Carbon Tracker</span>
          </div>
          
          <h1 className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-heading font-extrabold text-gray-900 tracking-tight mb-3 sm:mb-6 leading-[1.1] animate-in fade-in slide-in-from-bottom-6 duration-700">
            Track <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-teal-500">Footprint.</span><br/>
            Live Greener.
          </h1>
          
          <p className="text-sm sm:text-base lg:text-lg text-gray-600 mb-6 sm:mb-8 leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100 max-w-sm sm:max-w-md lg:max-w-none">
            Monitor daily transport, energy, and diet activities. Analyze emissions and build eco-friendly habits with actionable insights in a beautiful dashboard.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto animate-in fade-in slide-in-from-bottom-10 duration-700 delay-200">
            <Link to="/signup" className="w-full sm:w-auto">
              <Button size="default" className="w-full rounded-full shadow-lg shadow-primary/20 gap-2 group text-sm sm:text-base h-11 sm:h-12 px-6 sm:px-8">
                Start Tracking Free 
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
          
          {/* Quick Stats */}
          <div className="mt-8 sm:mt-12 flex items-center justify-center lg:justify-start gap-4 sm:gap-8 text-gray-500 animate-in fade-in duration-700 delay-300">
            <div className="flex flex-col items-center lg:items-start">
              <span className="text-xl sm:text-2xl font-bold text-gray-900">3+</span>
              <span className="text-[10px] sm:text-xs uppercase tracking-wider font-semibold">Categories</span>
            </div>
            <div className="w-px h-6 sm:h-8 bg-gray-200"></div>
            <div className="flex flex-col items-center lg:items-start">
              <span className="text-xl sm:text-2xl font-bold text-gray-900">100%</span>
              <span className="text-[10px] sm:text-xs uppercase tracking-wider font-semibold">Free</span>
            </div>
            <div className="w-px h-6 sm:h-8 hidden xs:block bg-gray-200"></div>
            <div className="hidden xs:flex flex-col items-center lg:items-start">
              <span className="text-xl sm:text-2xl font-bold text-gray-900">UI</span>
              <span className="text-[10px] sm:text-xs uppercase tracking-wider font-semibold">Premium</span>
            </div>
          </div>
        </div>

        {/* Visual Element (Mockup/Cards) */}
        <div className="flex-1 w-full max-w-sm lg:max-w-none relative animate-in fade-in slide-in-from-right-8 duration-1000 delay-300 block">
          <div className="relative w-full aspect-square max-h-[45vh] lg:max-h-[60vh] flex items-center justify-center">
            {/* Center Circle */}
            <div className="absolute w-[60%] h-[60%] bg-gradient-to-tr from-primary/20 to-teal-300/20 rounded-full blur-2xl animate-pulse"></div>
            
            {/* Floating Cards */}
            <div className="relative w-full h-full flex items-center justify-center scale-90 sm:scale-100">
              
              {/* Main Card */}
              <div className="absolute z-20 w-[75%] sm:w-[65%] lg:w-[60%] bg-white/90 backdrop-blur-xl rounded-2xl sm:rounded-3xl border border-white p-4 sm:p-5 shadow-2xl shadow-teal-900/10 transform transition-transform hover:-translate-y-2">
                <div className="flex justify-between items-center mb-3 sm:mb-4">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                      <Activity size={18} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 text-xs sm:text-sm">Daily Commute</p>
                      <p className="text-[10px] sm:text-xs text-gray-500">Today, 9:00 AM</p>
                    </div>
                  </div>
                  <span className="text-red-500 font-bold text-xs sm:text-sm">+2.4kg</span>
                </div>
                <div className="h-1.5 sm:h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-[65%] rounded-full"></div>
                </div>
              </div>

              {/* Secondary Card (Top Right) */}
              <div className="absolute z-10 w-[60%] sm:w-[50%] lg:w-[45%] bg-white/80 backdrop-blur-md rounded-2xl border border-white/50 p-3 sm:p-4 shadow-xl shadow-teal-900/5 top-[10%] sm:top-[15%] right-[0%] lg:right-[5%] transform rotate-3 transition-transform hover:rotate-0 hover:z-30 hover:-translate-y-1">
                <div className="flex items-center gap-2 sm:gap-3 mb-1 sm:mb-2">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                    <Leaf size={14} />
                  </div>
                  <p className="font-semibold text-gray-900 text-xs sm:text-sm">Eco Score</p>
                </div>
                <div className="text-xl sm:text-3xl font-bold text-gray-900">
                  85 <span className="text-[10px] sm:text-sm font-normal text-green-500 ml-1">↑ +5 today</span>
                </div>
              </div>

              {/* Third Card (Bottom Left) */}
              <div className="absolute z-10 w-[65%] sm:w-[55%] lg:w-[50%] bg-[#0B1120] rounded-2xl border border-gray-800 p-3 sm:p-4 shadow-2xl shadow-black/20 bottom-[10%] sm:bottom-[15%] left-[0%] lg:left-[5%] transform -rotate-3 transition-transform hover:rotate-0 hover:z-30 hover:-translate-y-1">
                <div className="flex items-center justify-between mb-2 sm:mb-3">
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <Lightbulb size={14} className="text-yellow-400" />
                    <span className="text-[10px] sm:text-xs font-medium text-gray-300">Suggestion</span>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-gray-200 font-medium leading-tight">Switch to LED bulbs to save 15kg CO₂ this month.</p>
              </div>

            </div>
          </div>
        </div>

      </main>

      {/* Simplified Footer */}
      <footer className="w-full flex-none py-3 border-t border-gray-200/50 bg-white/30 backdrop-blur-sm relative z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] sm:text-xs text-gray-500">
          <p>© {new Date().getFullYear()} EcoTrack. Empowering sustainable living.</p>
          <div className="flex gap-4 font-medium">
            <span className="cursor-not-allowed hover:text-gray-700 transition-colors">About</span>
            <span className="cursor-not-allowed hover:text-gray-700 transition-colors">Privacy</span>
            <span className="cursor-not-allowed hover:text-gray-700 transition-colors">Contact</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
