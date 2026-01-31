import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { ScrollArea } from "../components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import {
  CheckCircle2,
  XCircle,
  History,
  Filter,
  Trash2,
  ChevronRight,
  Clock,
  Pill,
} from "lucide-react";

const DISEASE_LABELS = {
  asthma: "Asthma",
  diabetes: "Diabetes",
  hypertension: "Hypertension",
  cardiovascular: "Cardiovascular",
  infections: "Infections",
  neurological_disorders: "Neurological",
  gastrointestinal: "GI Conditions",
  pain_management: "Pain Management",
  allergies: "Allergies",
};

const DISEASE_CONDITIONS = [
  { value: "all", label: "All Conditions" },
  { value: "asthma", label: "Asthma" },
  { value: "diabetes", label: "Diabetes" },
  { value: "hypertension", label: "Hypertension" },
  { value: "cardiovascular", label: "Cardiovascular" },
  { value: "infections", label: "Infections" },
  { value: "neurological_disorders", label: "Neurological Disorders" },
  { value: "gastrointestinal", label: "Gastrointestinal" },
  { value: "pain_management", label: "Pain Management" },
  { value: "allergies", label: "Allergies" },
];

export const HistoryPanel = ({ analyses, onSelect, onDelete, selectedId }) => {
  const [filterCondition, setFilterCondition] = useState("all");
  const [filterSuitability, setFilterSuitability] = useState("all");
  
  const filteredAnalyses = analyses.filter((analysis) => {
    const conditionMatch = filterCondition === "all" || analysis.disease_condition === filterCondition;
    const suitabilityMatch = 
      filterSuitability === "all" ||
      (filterSuitability === "suitable" && analysis.is_suitable) ||
      (filterSuitability === "not_suitable" && !analysis.is_suitable);
    return conditionMatch && suitabilityMatch;
  });
  
  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };
  
  return (
    <Card className="bg-white border-slate-200 shadow-sm h-full" data-testid="history-panel">
      <CardHeader className="pb-4 border-b border-slate-100">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold text-slate-900 flex items-center gap-2">
            <History className="w-5 h-5 text-[#0066FF]" />
            Analysis History
          </CardTitle>
          <Badge variant="secondary" className="bg-slate-100 text-slate-600">
            {filteredAnalyses.length}
          </Badge>
        </div>
        
        {/* Filters */}
        <div className="mt-4 space-y-3">
          <div className="flex items-center gap-2 text-xs text-slate-500 font-medium uppercase tracking-wider">
            <Filter className="w-3 h-3" />
            Filters
          </div>
          
          <Select value={filterCondition} onValueChange={setFilterCondition}>
            <SelectTrigger className="h-9 text-sm" data-testid="filter-condition">
              <SelectValue placeholder="Filter by condition" />
            </SelectTrigger>
            <SelectContent>
              {DISEASE_CONDITIONS.map((condition) => (
                <SelectItem key={condition.value} value={condition.value}>
                  {condition.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <Select value={filterSuitability} onValueChange={setFilterSuitability}>
            <SelectTrigger className="h-9 text-sm" data-testid="filter-suitability">
              <SelectValue placeholder="Filter by result" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Results</SelectItem>
              <SelectItem value="suitable">Suitable Only</SelectItem>
              <SelectItem value="not_suitable">Not Suitable Only</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      
      <CardContent className="p-0">
        {filteredAnalyses.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
            <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mb-4">
              <History className="w-8 h-8 text-slate-400" />
            </div>
            <p className="text-slate-600 font-medium">No analyses found</p>
            <p className="text-sm text-slate-400 mt-1">
              {analyses.length === 0
                ? "Run your first analysis to see history"
                : "Try adjusting your filters"}
            </p>
          </div>
        ) : (
          <ScrollArea className="h-[calc(100vh-380px)] min-h-[300px]">
            <div className="divide-y divide-slate-100">
              {filteredAnalyses.map((analysis) => (
                <div
                  key={analysis.id}
                  className={`p-4 cursor-pointer transition-colors duration-150 hover:bg-slate-50 ${
                    selectedId === analysis.id ? "bg-blue-50 border-l-2 border-l-[#0066FF]" : ""
                  }`}
                  onClick={() => onSelect(analysis)}
                  data-testid={`history-item-${analysis.id}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <Pill className="w-4 h-4 text-slate-400 flex-shrink-0" />
                        <p className="font-medium text-slate-900 text-sm truncate">
                          {analysis.tablet_formula.name}
                        </p>
                      </div>
                      
                      <div className="flex items-center gap-2 mb-2">
                        <Badge 
                          variant="outline" 
                          className="text-xs bg-slate-50 text-slate-600 border-slate-200"
                        >
                          {DISEASE_LABELS[analysis.disease_condition] || analysis.disease_condition}
                        </Badge>
                        {analysis.is_suitable ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                        ) : (
                          <XCircle className="w-4 h-4 text-red-500" />
                        )}
                      </div>
                      
                      <div className="flex items-center gap-1 text-xs text-slate-400">
                        <Clock className="w-3 h-3" />
                        {formatDate(analysis.timestamp)}
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0 text-slate-400 hover:text-red-500 hover:bg-red-50"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDelete(analysis.id);
                        }}
                        data-testid={`delete-btn-${analysis.id}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                      <ChevronRight className="w-4 h-4 text-slate-300" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        )}
      </CardContent>
    </Card>
  );
};
