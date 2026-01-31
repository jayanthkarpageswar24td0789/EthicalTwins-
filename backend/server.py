from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone
from emergentintegrations.llm.chat import LlmChat, UserMessage

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Disease conditions list
DISEASE_CONDITIONS = [
    "asthma",
    "diabetes",
    "hypertension",
    "cardiovascular",
    "infections",
    "neurological_disorders",
    "gastrointestinal",
    "pain_management",
    "allergies"
]

# Define Models
class TabletFormula(BaseModel):
    name: str = Field(..., min_length=1, max_length=200, description="Name of the tablet")
    composition: str = Field(..., min_length=1, description="Active ingredients and their quantities")
    dosage: str = Field(..., min_length=1, description="Dosage strength (e.g., 500mg)")
    tablet_type: str = Field(..., description="Type of tablet (e.g., immediate release, extended release)")
    additional_info: Optional[str] = Field(None, description="Additional information about the tablet")

class AnalysisRequest(BaseModel):
    tablet_formula: TabletFormula
    disease_condition: str = Field(..., description="Disease condition to test against")

class AnalysisResult(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    tablet_formula: TabletFormula
    disease_condition: str
    is_suitable: bool
    suitability_score: int = Field(..., ge=0, le=100)
    reasoning: List[str]
    warnings: List[str]
    recommendations: List[str]
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# AI Analysis function
async def analyze_tablet_with_ai(tablet: TabletFormula, disease: str) -> dict:
    """Use GPT-5.2 to analyze tablet suitability for a disease condition."""
    try:
        api_key = os.environ.get('EMERGENT_LLM_KEY')
        if not api_key:
            raise ValueError("EMERGENT_LLM_KEY not configured")
        
        chat = LlmChat(
            api_key=api_key,
            session_id=f"analysis-{uuid.uuid4()}",
            system_message="""You are a pharmaceutical expert AI assistant specializing in drug-disease compatibility analysis. 
            Your task is to analyze whether a given tablet formulation is suitable for treating a specific disease condition.
            
            You MUST respond in the following JSON format only, with no additional text:
            {
                "is_suitable": true/false,
                "suitability_score": 0-100,
                "reasoning": ["reason1", "reason2", "reason3"],
                "warnings": ["warning1", "warning2"],
                "recommendations": ["recommendation1", "recommendation2"]
            }
            
            Be thorough, accurate, and consider:
            - Active ingredient mechanisms
            - Dosage appropriateness
            - Drug interactions
            - Contraindications
            - Side effects relevant to the condition
            - Evidence-based medicine principles"""
        ).with_model("openai", "gpt-5.2")
        
        disease_display = disease.replace("_", " ").title()
        
        prompt = f"""Analyze the following tablet formulation for treating {disease_display}:

**Tablet Name:** {tablet.name}
**Composition:** {tablet.composition}
**Dosage:** {tablet.dosage}
**Type:** {tablet.tablet_type}
**Additional Info:** {tablet.additional_info or 'None provided'}

Provide a detailed analysis of whether this tablet is suitable for treating {disease_display}. 
Consider the mechanism of action, efficacy, safety profile, and any potential concerns.

Respond ONLY with the JSON format specified."""

        user_message = UserMessage(text=prompt)
        response = await chat.send_message(user_message)
        
        # Parse the JSON response
        import json
        # Clean the response - remove any markdown code blocks if present
        response_text = response.strip()
        if response_text.startswith("```"):
            response_text = response_text.split("```")[1]
            if response_text.startswith("json"):
                response_text = response_text[4:]
        response_text = response_text.strip()
        
        result = json.loads(response_text)
        return result
        
    except json.JSONDecodeError as e:
        logger.error(f"Failed to parse AI response: {e}")
        # Return a default response if parsing fails
        return {
            "is_suitable": False,
            "suitability_score": 0,
            "reasoning": ["Unable to complete analysis due to response parsing error"],
            "warnings": ["Analysis incomplete - please try again"],
            "recommendations": ["Consult with a healthcare professional for accurate assessment"]
        }
    except Exception as e:
        logger.error(f"AI analysis error: {e}")
        raise HTTPException(status_code=500, detail=f"AI analysis failed: {str(e)}")

# Routes
@api_router.get("/")
async def root():
    return {"message": "EthicalTwins API - Tablet Suitability Testing"}

@api_router.get("/disease-conditions")
async def get_disease_conditions():
    """Get list of available disease conditions."""
    return {"conditions": DISEASE_CONDITIONS}

@api_router.post("/analyze", response_model=AnalysisResult)
async def analyze_tablet(request: AnalysisRequest):
    """Analyze a tablet formula against a disease condition using AI."""
    
    # Validate disease condition
    if request.disease_condition not in DISEASE_CONDITIONS:
        raise HTTPException(
            status_code=400, 
            detail=f"Invalid disease condition. Must be one of: {', '.join(DISEASE_CONDITIONS)}"
        )
    
    # Perform AI analysis
    ai_result = await analyze_tablet_with_ai(request.tablet_formula, request.disease_condition)
    
    # Create analysis result
    analysis = AnalysisResult(
        tablet_formula=request.tablet_formula,
        disease_condition=request.disease_condition,
        is_suitable=ai_result.get("is_suitable", False),
        suitability_score=ai_result.get("suitability_score", 0),
        reasoning=ai_result.get("reasoning", []),
        warnings=ai_result.get("warnings", []),
        recommendations=ai_result.get("recommendations", [])
    )
    
    # Store in database
    doc = analysis.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    await db.analyses.insert_one(doc)
    
    return analysis

@api_router.get("/analyses", response_model=List[AnalysisResult])
async def get_analyses(
    disease_condition: Optional[str] = None,
    is_suitable: Optional[bool] = None,
    limit: int = 100
):
    """Get analysis history with optional filtering."""
    query = {}
    
    if disease_condition:
        query["disease_condition"] = disease_condition
    if is_suitable is not None:
        query["is_suitable"] = is_suitable
    
    analyses = await db.analyses.find(query, {"_id": 0}).sort("timestamp", -1).limit(limit).to_list(limit)
    
    # Convert ISO string timestamps back to datetime objects
    for analysis in analyses:
        if isinstance(analysis.get('timestamp'), str):
            analysis['timestamp'] = datetime.fromisoformat(analysis['timestamp'])
    
    return analyses

@api_router.get("/analyses/{analysis_id}", response_model=AnalysisResult)
async def get_analysis(analysis_id: str):
    """Get a specific analysis by ID."""
    analysis = await db.analyses.find_one({"id": analysis_id}, {"_id": 0})
    
    if not analysis:
        raise HTTPException(status_code=404, detail="Analysis not found")
    
    if isinstance(analysis.get('timestamp'), str):
        analysis['timestamp'] = datetime.fromisoformat(analysis['timestamp'])
    
    return analysis

@api_router.delete("/analyses/{analysis_id}")
async def delete_analysis(analysis_id: str):
    """Delete a specific analysis."""
    result = await db.analyses.delete_one({"id": analysis_id})
    
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Analysis not found")
    
    return {"message": "Analysis deleted successfully"}

@api_router.delete("/analyses")
async def clear_all_analyses():
    """Clear all analysis history."""
    await db.analyses.delete_many({})
    return {"message": "All analyses cleared"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
