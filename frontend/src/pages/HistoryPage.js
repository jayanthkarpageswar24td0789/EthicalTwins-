import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "sonner";
import { HistoryPanel } from "../components/HistoryPanel";
import { ResultDisplay } from "../components/ResultDisplay";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { History, Trash2, RefreshCw, ArrowLeft } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "../components/ui/alert-dialog";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function HistoryPage() {
  const [analyses, setAnalyses] = useState([]);
  const [selectedAnalysis, setSelectedAnalysis] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  
  const fetchAnalyses = async () => {
    setIsLoading(true);
    try {
      const response = await axios.get(`${API}/analyses?limit=100`);
      setAnalyses(response.data);
    } catch (error) {
      console.error("Failed to fetch analyses:", error);
      toast.error("Failed to load analysis history");
    } finally {
      setIsLoading(false);
    }
  };
  
  useEffect(() => {
    fetchAnalyses();
  }, []);
  
  const handleSelect = (analysis) => {
    setSelectedAnalysis(analysis);
  };
  
  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API}/analyses/${id}`);
      setAnalyses((prev) => prev.filter((a) => a.id !== id));
      if (selectedAnalysis?.id === id) {
        setSelectedAnalysis(null);
      }
      toast.success("Analysis deleted");
    } catch (error) {
      console.error("Failed to delete analysis:", error);
      toast.error("Failed to delete analysis");
    }
  };
  
  const handleClearAll = async () => {
    try {
      await axios.delete(`${API}/analyses`);
      setAnalyses([]);
      setSelectedAnalysis(null);
      toast.success("All analyses cleared");
    } catch (error) {
      console.error("Failed to clear analyses:", error);
      toast.error("Failed to clear analyses");
    }
  };
  
  return (
    <div className="min-h-screen bg-[#F8FAFC]" data-testid="history-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 font-['Manrope'] mb-2">
              Analysis History
            </h1>
            <p className="text-slate-600">
              View and manage your past tablet analyses
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={fetchAnalyses}
              className="text-slate-600"
              data-testid="refresh-btn"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
            
            {analyses.length > 0 && (
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-red-600 border-red-200 hover:bg-red-50"
                    data-testid="clear-all-btn"
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Clear All
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Clear All Analyses?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This will permanently delete all {analyses.length} analyses. This action cannot be undone.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={handleClearAll}
                      className="bg-red-600 hover:bg-red-700"
                    >
                      Delete All
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            )}
          </div>
        </div>
        
        {/* Main Content */}
        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <div className="flex flex-col items-center gap-4">
              <div className="w-12 h-12 border-3 border-slate-200 border-t-[#0066FF] rounded-full animate-spin" />
              <p className="text-slate-500">Loading history...</p>
            </div>
          </div>
        ) : analyses.length === 0 ? (
          <Card className="bg-white border-slate-200 shadow-sm">
            <CardContent className="flex flex-col items-center justify-center py-20">
              <div className="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center mb-6">
                <History className="w-10 h-10 text-slate-400" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">No Analyses Yet</h3>
              <p className="text-slate-500 text-center max-w-md mb-6">
                You haven't performed any tablet analyses yet. Start by analyzing a tablet formula.
              </p>
              <Button
                asChild
                className="bg-[#0066FF] hover:bg-[#0052CC]"
                data-testid="start-analysis-btn"
              >
                <a href="/analyze">Start First Analysis</a>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid lg:grid-cols-3 gap-6">
            {/* History Panel */}
            <div className="lg:col-span-1">
              <HistoryPanel
                analyses={analyses}
                onSelect={handleSelect}
                onDelete={handleDelete}
                selectedId={selectedAnalysis?.id}
              />
            </div>
            
            {/* Detail View */}
            <div className="lg:col-span-2">
              {selectedAnalysis ? (
                <div className="space-y-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSelectedAnalysis(null)}
                    className="text-slate-600 lg:hidden"
                    data-testid="back-to-list-btn"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to list
                  </Button>
                  <ResultDisplay result={selectedAnalysis} />
                </div>
              ) : (
                <Card className="bg-white border-slate-200 shadow-sm h-full min-h-[400px]">
                  <CardContent className="flex flex-col items-center justify-center h-full py-20">
                    <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mb-4">
                      <History className="w-8 h-8 text-slate-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">Select an Analysis</h3>
                    <p className="text-slate-500 text-center max-w-sm">
                      Click on an analysis from the list to view its details
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
