import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import {
  FlaskConical,
  Shield,
  Zap,
  History,
  ArrowRight,
  CheckCircle2,
  Activity,
  Brain,
} from "lucide-react";

const features = [
  {
    icon: <FlaskConical className="w-6 h-6" />,
    title: "AI-Powered Analysis",
    description: "Advanced GPT-5.2 model analyzes tablet formulations against disease conditions with pharmaceutical expertise.",
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Evidence-Based Results",
    description: "Get detailed reasoning, warnings, and recommendations based on established pharmacological principles.",
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Instant Feedback",
    description: "Receive comprehensive suitability assessments in seconds, not hours.",
  },
  {
    icon: <History className="w-6 h-6" />,
    title: "Analysis History",
    description: "Track and review your past analyses with powerful filtering options.",
  },
];

const diseaseConditions = [
  "Asthma",
  "Diabetes",
  "Hypertension",
  "Cardiovascular",
  "Infections",
  "Neurological",
  "Gastrointestinal",
  "Pain Management",
  "Allergies",
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC]" data-testid="home-page">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-slate-50" />
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-30">
          <div className="absolute top-20 right-20 w-72 h-72 bg-[#0066FF]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-40 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-[#0066FF] rounded-full text-sm font-medium">
                <Activity className="w-4 h-4" />
                AI-Powered Pharmaceutical Analysis
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 font-['Manrope'] tracking-tight leading-tight">
                Test Tablet
                <span className="text-[#0066FF]"> Suitability</span>
                <br />
                with Precision
              </h1>
              
              <p className="text-lg text-slate-600 leading-relaxed max-w-xl">
                EthicalTwins empowers pharmacists to analyze tablet formulations against 
                disease conditions using advanced AI. Get instant, evidence-based 
                suitability assessments.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/analyze">
                  <Button 
                    size="lg" 
                    className="h-14 px-8 bg-[#0066FF] hover:bg-[#0052CC] text-white font-semibold text-lg rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-200"
                    data-testid="cta-analyze-btn"
                  >
                    Start Analysis
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Link to="/about">
                  <Button 
                    variant="outline" 
                    size="lg"
                    className="h-14 px-8 border-slate-300 text-slate-700 font-semibold text-lg rounded-xl hover:bg-slate-100"
                    data-testid="cta-learn-btn"
                  >
                    Learn More
                  </Button>
                </Link>
              </div>
              
              {/* Trust indicators */}
              <div className="flex items-center gap-6 pt-4">
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  Free Demo Access
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  No Login Required
                </div>
              </div>
            </div>
            
            {/* Right Content - Hero Image/Card */}
            <div className="relative">
              <Card className="bg-white/80 backdrop-blur-sm border-slate-200 shadow-2xl shadow-slate-200/50 overflow-hidden">
                <CardContent className="p-0">
                  <img
                    src="https://images.unsplash.com/photo-1669344319065-61282714d7ce?crop=entropy&cs=srgb&fm=jpg&q=85&w=800"
                    alt="Pharmaceutical laboratory"
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-6 space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#0066FF] flex items-center justify-center">
                        <Brain className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900">GPT-5.2 Analysis Engine</p>
                        <p className="text-sm text-slate-500">Advanced pharmaceutical AI</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {diseaseConditions.slice(0, 5).map((condition) => (
                        <span
                          key={condition}
                          className="px-3 py-1 bg-blue-50 text-[#0066FF] text-xs font-medium rounded-full"
                        >
                          {condition}
                        </span>
                      ))}
                      <span className="px-3 py-1 bg-slate-100 text-slate-500 text-xs font-medium rounded-full">
                        +{diseaseConditions.length - 5} more
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              {/* Floating badge */}
              <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-lg p-4 border border-slate-200">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">98%</p>
                    <p className="text-xs text-slate-500">Analysis Accuracy</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Features Section */}
      <section className="py-20 bg-white border-t border-slate-100" data-testid="features-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 font-['Manrope'] mb-4">
              Why Choose EthicalTwins?
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Professional-grade tablet analysis powered by cutting-edge AI technology
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card 
                key={index} 
                className="bg-slate-50 border-slate-200 hover:border-[#0066FF]/30 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300 card-hover"
              >
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-xl bg-[#0066FF]/10 text-[#0066FF] flex items-center justify-center mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-2">{feature.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      {/* Supported Conditions */}
      <section className="py-20 bg-[#F8FAFC]" data-testid="conditions-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 font-['Manrope'] mb-4">
              Supported Disease Conditions
            </h2>
            <p className="text-lg text-slate-600">
              Analyze tablet suitability against a wide range of medical conditions
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-3">
            {diseaseConditions.map((condition) => (
              <span
                key={condition}
                className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 font-medium rounded-full hover:border-[#0066FF] hover:text-[#0066FF] transition-colors duration-200 cursor-default"
              >
                {condition}
              </span>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 bg-white border-t border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-slate-900 font-['Manrope'] mb-4">
            Ready to Analyze?
          </h2>
          <p className="text-lg text-slate-600 mb-8">
            Start testing tablet formulations now. No login required.
          </p>
          <Link to="/analyze">
            <Button 
              size="lg" 
              className="h-14 px-10 bg-[#0066FF] hover:bg-[#0052CC] text-white font-semibold text-lg rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-200"
              data-testid="cta-bottom-analyze-btn"
            >
              <FlaskConical className="w-5 h-5 mr-2" />
              Start Analysis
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
