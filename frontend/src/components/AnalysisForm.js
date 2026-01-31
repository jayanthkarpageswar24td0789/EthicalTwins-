import { useState } from "react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { FlaskConical, Pill, Activity, AlertCircle } from "lucide-react";
import { toast } from "sonner";

const DISEASE_CONDITIONS = [
  { value: "asthma", label: "Asthma" },
  { value: "diabetes", label: "Diabetes" },
  { value: "hypertension", label: "Hypertension" },
  { value: "cardiovascular", label: "Cardiovascular Disease" },
  { value: "infections", label: "Infections" },
  { value: "neurological_disorders", label: "Neurological Disorders" },
  { value: "gastrointestinal", label: "Gastrointestinal Conditions" },
  { value: "pain_management", label: "Pain Management" },
  { value: "allergies", label: "Allergies" },
];

const TABLET_TYPES = [
  "Immediate Release",
  "Extended Release",
  "Delayed Release",
  "Chewable",
  "Sublingual",
  "Effervescent",
  "Film-Coated",
  "Enteric-Coated",
];

export const AnalysisForm = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState({
    name: "",
    composition: "",
    dosage: "",
    tablet_type: "",
    additional_info: "",
    disease_condition: "",
  });
  
  const [errors, setErrors] = useState({});
  
  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = "Tablet name is required";
    }
    if (!formData.composition.trim()) {
      newErrors.composition = "Composition is required";
    }
    if (!formData.dosage.trim()) {
      newErrors.dosage = "Dosage is required";
    }
    if (!formData.tablet_type) {
      newErrors.tablet_type = "Please select a tablet type";
    }
    if (!formData.disease_condition) {
      newErrors.disease_condition = "Please select a disease condition";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast.error("Please fill in all required fields");
      return;
    }
    
    const analysisRequest = {
      tablet_formula: {
        name: formData.name.trim(),
        composition: formData.composition.trim(),
        dosage: formData.dosage.trim(),
        tablet_type: formData.tablet_type,
        additional_info: formData.additional_info.trim() || null,
      },
      disease_condition: formData.disease_condition,
    };
    
    onSubmit(analysisRequest);
  };
  
  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }));
    }
  };
  
  return (
    <Card className="bg-white border-slate-200 shadow-sm" data-testid="analysis-form-card">
      <CardHeader className="pb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
            <FlaskConical className="w-6 h-6 text-[#0066FF]" />
          </div>
          <div>
            <CardTitle className="text-2xl font-bold text-slate-900 font-['Manrope']">
              Tablet Analysis
            </CardTitle>
            <CardDescription className="text-slate-500">
              Enter tablet details to analyze suitability
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6" data-testid="analysis-form">
          {/* Tablet Name */}
          <div className="space-y-2">
            <Label htmlFor="name" className="flex items-center gap-2 text-slate-700 font-semibold">
              <Pill className="w-4 h-4 text-[#0066FF]" />
              Tablet Name *
            </Label>
            <Input
              id="name"
              placeholder="e.g., Metformin HCl 500mg"
              value={formData.name}
              onChange={(e) => handleInputChange("name", e.target.value)}
              className={`h-12 ${errors.name ? "border-red-500 focus:ring-red-500" : ""}`}
              data-testid="input-tablet-name"
            />
            {errors.name && (
              <p className="text-sm text-red-500 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.name}
              </p>
            )}
          </div>
          
          {/* Composition */}
          <div className="space-y-2">
            <Label htmlFor="composition" className="flex items-center gap-2 text-slate-700 font-semibold">
              <Activity className="w-4 h-4 text-[#0066FF]" />
              Composition (Active Ingredients) *
            </Label>
            <Textarea
              id="composition"
              placeholder="e.g., Metformin Hydrochloride 500mg, Microcrystalline Cellulose, Povidone K30..."
              value={formData.composition}
              onChange={(e) => handleInputChange("composition", e.target.value)}
              className={`min-h-[100px] resize-none ${errors.composition ? "border-red-500 focus:ring-red-500" : ""}`}
              data-testid="input-composition"
            />
            {errors.composition && (
              <p className="text-sm text-red-500 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.composition}
              </p>
            )}
          </div>
          
          {/* Dosage and Tablet Type Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Dosage */}
            <div className="space-y-2">
              <Label htmlFor="dosage" className="text-slate-700 font-semibold">
                Dosage Strength *
              </Label>
              <Input
                id="dosage"
                placeholder="e.g., 500mg, 10mg/5ml"
                value={formData.dosage}
                onChange={(e) => handleInputChange("dosage", e.target.value)}
                className={`h-12 ${errors.dosage ? "border-red-500 focus:ring-red-500" : ""}`}
                data-testid="input-dosage"
              />
              {errors.dosage && (
                <p className="text-sm text-red-500 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {errors.dosage}
                </p>
              )}
            </div>
            
            {/* Tablet Type */}
            <div className="space-y-2">
              <Label className="text-slate-700 font-semibold">
                Tablet Type *
              </Label>
              <Select
                value={formData.tablet_type}
                onValueChange={(value) => handleInputChange("tablet_type", value)}
              >
                <SelectTrigger 
                  className={`h-12 ${errors.tablet_type ? "border-red-500 focus:ring-red-500" : ""}`}
                  data-testid="select-tablet-type"
                >
                  <SelectValue placeholder="Select tablet type" />
                </SelectTrigger>
                <SelectContent>
                  {TABLET_TYPES.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.tablet_type && (
                <p className="text-sm text-red-500 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {errors.tablet_type}
                </p>
              )}
            </div>
          </div>
          
          {/* Disease Condition */}
          <div className="space-y-2">
            <Label className="text-slate-700 font-semibold">
              Disease Condition to Test Against *
            </Label>
            <Select
              value={formData.disease_condition}
              onValueChange={(value) => handleInputChange("disease_condition", value)}
            >
              <SelectTrigger 
                className={`h-12 ${errors.disease_condition ? "border-red-500 focus:ring-red-500" : ""}`}
                data-testid="select-disease-condition"
              >
                <SelectValue placeholder="Select disease condition" />
              </SelectTrigger>
              <SelectContent>
                {DISEASE_CONDITIONS.map((condition) => (
                  <SelectItem key={condition.value} value={condition.value}>
                    {condition.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.disease_condition && (
              <p className="text-sm text-red-500 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.disease_condition}
              </p>
            )}
          </div>
          
          {/* Additional Info */}
          <div className="space-y-2">
            <Label htmlFor="additional_info" className="text-slate-700 font-semibold">
              Additional Information (Optional)
            </Label>
            <Textarea
              id="additional_info"
              placeholder="Any additional details about the tablet, manufacturer, special considerations..."
              value={formData.additional_info}
              onChange={(e) => handleInputChange("additional_info", e.target.value)}
              className="min-h-[80px] resize-none"
              data-testid="input-additional-info"
            />
          </div>
          
          {/* Submit Button */}
          <Button
            type="submit"
            disabled={isLoading}
            className="w-full h-14 bg-[#0066FF] hover:bg-[#0052CC] text-white font-semibold text-lg rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-200"
            data-testid="submit-analysis-btn"
          >
            {isLoading ? (
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Analyzing...
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <FlaskConical className="w-5 h-5" />
                Analyze Tablet
              </div>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};
