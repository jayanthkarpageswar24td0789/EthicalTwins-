import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { AnalysisForm } from "../components/AnalysisForm";
import { ResultDisplay } from "../components/ResultDisplay";
import { LoadingState } from "../components/LoadingState";
import { Button } from "../components/ui/button";
import { ArrowLeft, RotateCcw } from "lucide-react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function AnalyzePage() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  
  const handleSubmit = async (analysisRequest) => {
    setIsLoading(true);
    setResult(null);
    
    try {
      const response = await axios.post(`${API}/analyze`, analysisRequest);
      setResult(response.data);
      toast.success("Analysis completed successfully!");
    } catch (error) {
      console.error("Analysis error:", error);
      const errorMessage = error.response?.data?.detail || "Failed to analyze tablet. Please try again.";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleReset = () => {
    setResult(null);
  };
  
  return (
    <div className="min-h-screen bg-[#F8FAFC] py-8 px-4 sm:px-6 lg:px-8" data-testid="analyze-page">
      <div className="max-w-4xl mx-auto">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 font-['Manrope'] mb-2">
            Tablet Analysis
          </h1>
          <p className="text-slate-600">
            Enter tablet formula details and select a disease condition to analyze suitability.
          </p>
        </div>
        
        {/* Main Content */}
        {isLoading ? (
          <LoadingState />
        ) : result ? (
          <div className="space-y-6">
            {/* Action buttons */}
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                onClick={handleReset}
                className="text-slate-600"
                data-testid="new-analysis-btn"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                New Analysis
              </Button>
            </div>
            
            {/* Results */}
            <ResultDisplay result={result} />
          </div>
        ) : (
          <AnalysisForm onSubmit={handleSubmit} isLoading={isLoading} />
        )}
      </div>
    </div>
  );
}
