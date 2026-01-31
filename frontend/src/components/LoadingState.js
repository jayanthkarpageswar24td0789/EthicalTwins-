import { Card, CardContent } from "../components/ui/card";
import { FlaskConical, Dna, Activity, Brain } from "lucide-react";

export const LoadingState = () => {
  return (
    <Card className="bg-white border-slate-200 shadow-sm overflow-hidden" data-testid="loading-state">
      <CardContent className="p-8">
        <div className="flex flex-col items-center justify-center text-center">
          {/* Animated Icon */}
          <div className="relative mb-6">
            <div className="w-24 h-24 rounded-full bg-blue-50 flex items-center justify-center">
              <FlaskConical className="w-12 h-12 text-[#0066FF]" />
            </div>
            {/* Pulse rings */}
            <div className="absolute inset-0 rounded-full border-2 border-[#0066FF]/30 animate-pulse-ring" />
            <div className="absolute inset-0 rounded-full border-2 border-[#0066FF]/20 animate-pulse-ring" style={{ animationDelay: "0.5s" }} />
          </div>
          
          {/* Title */}
          <h3 className="text-xl font-semibold text-slate-900 mb-2 font-['Manrope']">
            Analyzing Tablet Formula
          </h3>
          <p className="text-slate-500 mb-8 max-w-md">
            Our AI is evaluating the composition against the selected disease condition...
          </p>
          
          {/* Progress Steps */}
          <div className="w-full max-w-sm space-y-3">
            <ProgressStep
              icon={<Dna className="w-4 h-4" />}
              label="Analyzing composition"
              isActive
              delay="0s"
            />
            <ProgressStep
              icon={<Activity className="w-4 h-4" />}
              label="Evaluating mechanism of action"
              delay="0.3s"
            />
            <ProgressStep
              icon={<Brain className="w-4 h-4" />}
              label="Generating recommendations"
              delay="0.6s"
            />
          </div>
          
          {/* Scanning bar */}
          <div className="w-full max-w-sm h-1 bg-slate-100 rounded-full mt-8 overflow-hidden">
            <div className="h-full scanning-gradient" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

const ProgressStep = ({ icon, label, isActive, delay }) => {
  return (
    <div 
      className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 animate-fade-in-up"
      style={{ animationDelay: delay }}
    >
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
        isActive ? "bg-[#0066FF] text-white" : "bg-slate-200 text-slate-500"
      }`}>
        {icon}
      </div>
      <span className="text-sm text-slate-600">{label}</span>
      {isActive && (
        <div className="ml-auto w-4 h-4 border-2 border-[#0066FF]/30 border-t-[#0066FF] rounded-full animate-spin" />
      )}
    </div>
  );
};
