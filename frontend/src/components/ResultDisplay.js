import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Separator } from "../components/ui/separator";
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Lightbulb,
  Pill,
  Activity,
  Clock,
  ChevronRight,
} from "lucide-react";

const DISEASE_LABELS = {
  asthma: "Asthma",
  diabetes: "Diabetes",
  hypertension: "Hypertension",
  cardiovascular: "Cardiovascular Disease",
  infections: "Infections",
  neurological_disorders: "Neurological Disorders",
  gastrointestinal: "Gastrointestinal Conditions",
  pain_management: "Pain Management",
  allergies: "Allergies",
};

const ScoreCircle = ({ score }) => {
  const getScoreClass = () => {
    if (score >= 70) return "border-emerald-500 text-emerald-600 bg-emerald-50";
    if (score >= 40) return "border-amber-500 text-amber-600 bg-amber-50";
    return "border-red-500 text-red-600 bg-red-50";
  };
  
  const getScoreLabel = () => {
    if (score >= 70) return "High";
    if (score >= 40) return "Moderate";
    return "Low";
  };
  
  return (
    <div className={`w-28 h-28 rounded-full border-4 flex flex-col items-center justify-center ${getScoreClass()}`}>
      <span className="text-3xl font-bold">{score}</span>
      <span className="text-xs font-medium uppercase tracking-wide">{getScoreLabel()}</span>
    </div>
  );
};

export const ResultDisplay = ({ result }) => {
  if (!result) return null;
  
  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleString("en-US", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };
  
  return (
    <div className="space-y-6 animate-fade-in-up" data-testid="result-display">
      {/* Main Result Card */}
      <Card className="bg-white border-slate-200 shadow-sm overflow-hidden">
        <CardHeader className="bg-slate-50 border-b border-slate-200 pb-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <CardTitle className="text-2xl font-bold text-slate-900 font-['Manrope'] mb-2">
                Analysis Results
              </CardTitle>
              <div className="flex items-center gap-2 text-slate-500 text-sm">
                <Clock className="w-4 h-4" />
                {formatDate(result.timestamp)}
              </div>
            </div>
            
            {/* Suitability Badge */}
            {result.is_suitable ? (
              <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 px-4 py-2 text-sm font-semibold" data-testid="badge-suitable">
                <CheckCircle2 className="w-4 h-4 mr-2" />
                Suitable for Treatment
              </Badge>
            ) : (
              <Badge className="bg-red-100 text-red-700 hover:bg-red-100 px-4 py-2 text-sm font-semibold" data-testid="badge-not-suitable">
                <XCircle className="w-4 h-4 mr-2" />
                Not Recommended
              </Badge>
            )}
          </div>
        </CardHeader>
        
        <CardContent className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Score Section */}
            <div className="flex flex-col items-center text-center">
              <ScoreCircle score={result.suitability_score} />
              <p className="mt-3 text-sm text-slate-600 font-medium">Suitability Score</p>
            </div>
            
            {/* Tablet Info */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0">
                  <Pill className="w-5 h-5 text-[#0066FF]" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">{result.tablet_formula.name}</h4>
                  <p className="text-sm text-slate-500">{result.tablet_formula.dosage} • {result.tablet_formula.tablet_type}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center flex-shrink-0">
                  <Activity className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">Tested For</h4>
                  <p className="text-sm text-slate-500">{DISEASE_LABELS[result.disease_condition] || result.disease_condition}</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      
      {/* Reasoning Section */}
      {result.reasoning && result.reasoning.length > 0 && (
        <Card className="bg-white border-slate-200 shadow-sm" data-testid="reasoning-section">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-semibold text-slate-900 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#0066FF]" />
              Analysis Reasoning
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {result.reasoning.map((reason, index) => (
                <li key={index} className="flex items-start gap-3 text-slate-700">
                  <ChevronRight className="w-4 h-4 text-[#0066FF] mt-1 flex-shrink-0" />
                  <span className="text-sm leading-relaxed">{reason}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
      
      {/* Warnings Section */}
      {result.warnings && result.warnings.length > 0 && (
        <Card className="bg-amber-50 border-amber-200 shadow-sm" data-testid="warnings-section">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-semibold text-amber-800 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5" />
              Warnings & Precautions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {result.warnings.map((warning, index) => (
                <li key={index} className="flex items-start gap-3 text-amber-900">
                  <AlertTriangle className="w-4 h-4 text-amber-600 mt-1 flex-shrink-0" />
                  <span className="text-sm leading-relaxed">{warning}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
      
      {/* Recommendations Section */}
      {result.recommendations && result.recommendations.length > 0 && (
        <Card className="bg-blue-50 border-blue-200 shadow-sm" data-testid="recommendations-section">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-semibold text-blue-800 flex items-center gap-2">
              <Lightbulb className="w-5 h-5" />
              Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {result.recommendations.map((rec, index) => (
                <li key={index} className="flex items-start gap-3 text-blue-900">
                  <Lightbulb className="w-4 h-4 text-blue-600 mt-1 flex-shrink-0" />
                  <span className="text-sm leading-relaxed">{rec}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
      
      {/* Composition Details */}
      <Card className="bg-white border-slate-200 shadow-sm">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-semibold text-slate-900">
            Composition Details
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-wrap">
            {result.tablet_formula.composition}
          </p>
          {result.tablet_formula.additional_info && (
            <>
              <Separator className="my-4" />
              <div>
                <h4 className="text-sm font-semibold text-slate-700 mb-2">Additional Information</h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {result.tablet_formula.additional_info}
                </p>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
