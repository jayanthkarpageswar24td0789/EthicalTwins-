import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Link } from "react-router-dom";
import {
  FlaskConical,
  Shield,
  Brain,
  CheckCircle2,
  ArrowRight,
  Activity,
  Lightbulb,
  Users,
} from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC]" data-testid="about-page">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-slate-50" />
        <div className="absolute top-0 left-0 w-1/2 h-full opacity-20">
          <div className="absolute top-20 left-20 w-72 h-72 bg-[#0066FF]/10 rounded-full blur-3xl" />
        </div>
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-[#0066FF] rounded-full text-sm font-medium mb-6">
            <FlaskConical className="w-4 h-4" />
            About EthicalTwins
          </div>
          
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 font-['Manrope'] mb-6">
            Empowering Pharmacists with
            <span className="text-[#0066FF]"> AI Intelligence</span>
          </h1>
          
          <p className="text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
            EthicalTwins is a cutting-edge platform designed to help pharmacists and pharmaceutical 
            professionals quickly assess tablet formulation suitability for various disease conditions 
            using advanced AI analysis.
          </p>
        </div>
      </section>
      
      {/* Mission Section */}
      <section className="py-16 bg-white border-t border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 font-['Manrope'] mb-6">
                Our Mission
              </h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                We believe that pharmacists should have access to powerful, AI-driven tools that 
                enhance their expertise and enable faster, more informed decision-making when 
                evaluating pharmaceutical formulations.
              </p>
              <p className="text-slate-600 leading-relaxed">
                EthicalTwins bridges the gap between pharmaceutical knowledge and AI technology, 
                providing instant, evidence-based suitability assessments that support—not replace—
                professional judgment.
              </p>
            </div>
            
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1580281657527-47f249e8f4df?crop=entropy&cs=srgb&fm=jpg&q=85&w=600"
                alt="Pharmacist at work"
                className="rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-lg p-4 border border-slate-200">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[#0066FF]/10 flex items-center justify-center">
                    <Users className="w-6 h-6 text-[#0066FF]" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">For Pharmacists</p>
                    <p className="text-xs text-slate-500">By Healthcare Experts</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* How It Works */}
      <section className="py-16 bg-[#F8FAFC]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 font-['Manrope'] mb-4">
              How It Works
            </h2>
            <p className="text-lg text-slate-600">
              Simple, fast, and powered by advanced AI
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-white border-slate-200 relative">
              <div className="absolute -top-4 left-6 w-8 h-8 rounded-full bg-[#0066FF] text-white font-bold flex items-center justify-center">
                1
              </div>
              <CardContent className="p-6 pt-8">
                <Activity className="w-10 h-10 text-[#0066FF] mb-4" />
                <h3 className="font-semibold text-slate-900 mb-2">Input Formula</h3>
                <p className="text-sm text-slate-600">
                  Enter the tablet's name, composition, dosage, and type into our intuitive form.
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-white border-slate-200 relative">
              <div className="absolute -top-4 left-6 w-8 h-8 rounded-full bg-[#0066FF] text-white font-bold flex items-center justify-center">
                2
              </div>
              <CardContent className="p-6 pt-8">
                <Brain className="w-10 h-10 text-[#0066FF] mb-4" />
                <h3 className="font-semibold text-slate-900 mb-2">AI Analysis</h3>
                <p className="text-sm text-slate-600">
                  Our GPT-5.2 model analyzes the formulation against your selected disease condition.
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-white border-slate-200 relative">
              <div className="absolute -top-4 left-6 w-8 h-8 rounded-full bg-[#0066FF] text-white font-bold flex items-center justify-center">
                3
              </div>
              <CardContent className="p-6 pt-8">
                <Lightbulb className="w-10 h-10 text-[#0066FF] mb-4" />
                <h3 className="font-semibold text-slate-900 mb-2">Get Insights</h3>
                <p className="text-sm text-slate-600">
                  Receive detailed suitability scores, reasoning, warnings, and recommendations.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      
      {/* Features */}
      <section className="py-16 bg-white border-t border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 font-['Manrope'] mb-4">
              Key Features
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-start gap-4 p-6 bg-slate-50 rounded-xl">
              <div className="w-12 h-12 rounded-lg bg-[#0066FF]/10 flex items-center justify-center flex-shrink-0">
                <CheckCircle2 className="w-6 h-6 text-[#0066FF]" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-1">Evidence-Based Analysis</h3>
                <p className="text-sm text-slate-600">
                  Suitability assessments based on established pharmacological principles and drug-disease interactions.
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-4 p-6 bg-slate-50 rounded-xl">
              <div className="w-12 h-12 rounded-lg bg-[#0066FF]/10 flex items-center justify-center flex-shrink-0">
                <Shield className="w-6 h-6 text-[#0066FF]" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-1">Safety Warnings</h3>
                <p className="text-sm text-slate-600">
                  Automatic identification of potential contraindications, drug interactions, and precautions.
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-4 p-6 bg-slate-50 rounded-xl">
              <div className="w-12 h-12 rounded-lg bg-[#0066FF]/10 flex items-center justify-center flex-shrink-0">
                <Brain className="w-6 h-6 text-[#0066FF]" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-1">GPT-5.2 Powered</h3>
                <p className="text-sm text-slate-600">
                  Leveraging the latest OpenAI model for accurate, nuanced pharmaceutical analysis.
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-4 p-6 bg-slate-50 rounded-xl">
              <div className="w-12 h-12 rounded-lg bg-[#0066FF]/10 flex items-center justify-center flex-shrink-0">
                <Activity className="w-6 h-6 text-[#0066FF]" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-1">History Tracking</h3>
                <p className="text-sm text-slate-600">
                  Save and review up to 100 past analyses with powerful filtering and search capabilities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Disclaimer */}
      <section className="py-12 bg-amber-50 border-t border-amber-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center flex-shrink-0">
              <Shield className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <h3 className="font-semibold text-amber-900 mb-2">Important Disclaimer</h3>
              <p className="text-sm text-amber-800 leading-relaxed">
                EthicalTwins is designed as a supportive tool for pharmaceutical professionals. 
                All analysis results are AI-generated and should be used as a reference only. 
                They do not replace professional medical judgment, clinical evaluation, or 
                regulatory compliance requirements. Always consult relevant clinical guidelines 
                and healthcare providers for final treatment decisions.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-slate-900 font-['Manrope'] mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-slate-600 mb-8">
            Try our tablet analysis tool now—no login required.
          </p>
          <Link to="/analyze">
            <Button 
              size="lg" 
              className="h-14 px-10 bg-[#0066FF] hover:bg-[#0052CC] text-white font-semibold text-lg rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-200"
              data-testid="about-cta-btn"
            >
              Start Analysis
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="py-8 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <FlaskConical className="w-5 h-5 text-[#0066FF]" />
              <span className="font-semibold text-slate-900">EthicalTwins</span>
            </div>
            <p className="text-sm text-slate-500">
              Demo version for pharmaceutical tablet suitability testing
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
