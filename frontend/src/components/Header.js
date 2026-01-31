import { Link, useLocation } from "react-router-dom";
import { FlaskConical, History, Home, Info } from "lucide-react";

export const Header = () => {
  const location = useLocation();
  
  const isActive = (path) => location.pathname === path;
  
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200/50" data-testid="main-header">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group" data-testid="logo-link">
            <div className="w-10 h-10 rounded-xl bg-[#0066FF] flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:shadow-blue-500/40 transition-shadow duration-300">
              <FlaskConical className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl text-slate-900 tracking-tight font-['Manrope']">
              EthicalTwins
            </span>
          </Link>
          
          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-1" data-testid="main-nav">
            <Link
              to="/"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-colors duration-200 ${
                isActive("/")
                  ? "bg-blue-50 text-[#0066FF]"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
              data-testid="nav-home"
            >
              <Home className="w-4 h-4" />
              Home
            </Link>
            <Link
              to="/analyze"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-colors duration-200 ${
                isActive("/analyze")
                  ? "bg-blue-50 text-[#0066FF]"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
              data-testid="nav-analyze"
            >
              <FlaskConical className="w-4 h-4" />
              Analyze
            </Link>
            <Link
              to="/history"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-colors duration-200 ${
                isActive("/history")
                  ? "bg-blue-50 text-[#0066FF]"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
              data-testid="nav-history"
            >
              <History className="w-4 h-4" />
              History
            </Link>
            <Link
              to="/about"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-colors duration-200 ${
                isActive("/about")
                  ? "bg-blue-50 text-[#0066FF]"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
              data-testid="nav-about"
            >
              <Info className="w-4 h-4" />
              About
            </Link>
          </nav>
          
          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-2">
            <Link
              to="/analyze"
              className="w-10 h-10 rounded-lg bg-[#0066FF] flex items-center justify-center text-white"
              data-testid="mobile-analyze-btn"
            >
              <FlaskConical className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
      
      {/* Mobile navigation */}
      <div className="md:hidden border-t border-slate-200 bg-white">
        <nav className="flex justify-around py-2" data-testid="mobile-nav">
          <Link
            to="/"
            className={`flex flex-col items-center gap-1 px-4 py-2 text-xs font-medium ${
              isActive("/") ? "text-[#0066FF]" : "text-slate-500"
            }`}
            data-testid="mobile-nav-home"
          >
            <Home className="w-5 h-5" />
            Home
          </Link>
          <Link
            to="/analyze"
            className={`flex flex-col items-center gap-1 px-4 py-2 text-xs font-medium ${
              isActive("/analyze") ? "text-[#0066FF]" : "text-slate-500"
            }`}
            data-testid="mobile-nav-analyze"
          >
            <FlaskConical className="w-5 h-5" />
            Analyze
          </Link>
          <Link
            to="/history"
            className={`flex flex-col items-center gap-1 px-4 py-2 text-xs font-medium ${
              isActive("/history") ? "text-[#0066FF]" : "text-slate-500"
            }`}
            data-testid="mobile-nav-history"
          >
            <History className="w-5 h-5" />
            History
          </Link>
          <Link
            to="/about"
            className={`flex flex-col items-center gap-1 px-4 py-2 text-xs font-medium ${
              isActive("/about") ? "text-[#0066FF]" : "text-slate-500"
            }`}
            data-testid="mobile-nav-about"
          >
            <Info className="w-5 h-5" />
            About
          </Link>
        </nav>
      </div>
    </header>
  );
};
