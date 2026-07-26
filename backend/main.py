import os
import pickle
from contextlib import asynccontextmanager
from typing import Optional

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

# Global variables for models
classifier = None
vectorizer = None


class PredictionRequest(BaseModel):
    text: str = Field(..., min_length=1, max_length=5000)


class PredictionResponse(BaseModel):
    sentiment: str
    confidence: float
    model: str = "svm"


class HealthResponse(BaseModel):
    status: str
    version: str


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    global classifier, vectorizer
    try:
        # Load pre-trained models
        model_dir = os.path.dirname(__file__)
        classifier_path = os.path.join(model_dir, "models", "svm_classifier.pkl")
        vectorizer_path = os.path.join(model_dir, "models", "vectorizer.pkl")

        if os.path.exists(classifier_path) and os.path.exists(vectorizer_path):
            with open(classifier_path, "rb") as f:
                classifier = pickle.load(f)
            with open(vectorizer_path, "rb") as f:
                vectorizer = pickle.load(f)
            print("✓ Models loaded successfully")
        else:
            print("⚠ Model files not found. Using fallback mode.")
    except Exception as e:
        print(f"✗ Failed to load models: {e}")

    yield

    # Shutdown
    print("Shutting down server...")


app = FastAPI(
    title="IMDB Sentiment Analyzer API",
    description="API for analyzing sentiment of IMDB movie reviews",
    version="1.0.0",
    lifespan=lifespan,
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/v1/health", response_model=HealthResponse)
async def health():
    """Health check endpoint"""
    return {"status": "ok", "version": "1.0.0"}


@app.post("/api/v1/predict", response_model=PredictionResponse)
async def predict(request: PredictionRequest) -> PredictionResponse:
    """
    Predict sentiment of a movie review

    Args:
        request: PredictionRequest with text field

    Returns:
        PredictionResponse with sentiment and confidence
    """
    text = request.text.strip()

    if not text:
        raise HTTPException(status_code=400, detail="Text cannot be empty")

    try:
        if classifier and vectorizer:
            # Use trained SVM model
            features = vectorizer.transform([text])
            prediction = classifier.predict(features)[0]
            probabilities = classifier.decision_function(features)[0]

            # Convert to probability
            confidence = 1 / (1 + abs(probabilities)) if probabilities != 0 else 0.5

            sentiment = "positive" if prediction == 1 else "negative"
            return PredictionResponse(
                sentiment=sentiment, confidence=float(confidence), model="svm"
            )
        else:
            # Fallback: simple keyword-based sentiment analysis
            return fallback_predict(text)

    except Exception as e:
        print(f"Prediction error: {e}")
        raise HTTPException(status_code=500, detail="Prediction failed")


def fallback_predict(text: str) -> PredictionResponse:
    """Simple keyword-based sentiment prediction for fallback"""
    text_lower = text.lower()

    positive_keywords = [
        "amazing",
        "excellent",
        "fantastic",
        "wonderful",
        "great",
        "good",
        "love",
        "loved",
        "perfect",
        "brilliant",
        "outstanding",
        "superb",
        "beautiful",
        "awesome",
        "incredible",
        "masterpiece",
        "delightful",
        "phenomenal",
        "top-notch",
        "stellar",
        "magnificent",
        "marvelous",
        "extraordinary",
        "splendid",
        "terrific",
        "enjoyable",
        "entertaining",
        "fun",
        "like",
        "liked",
        "best",
        "recommend",
    ]

    negative_keywords = [
        "terrible",
        "awful",
        "horrible",
        "bad",
        "worst",
        "hate",
        "hated",
        "disappointing",
        "disappointed",
        "dislike",
        "poor",
        "waste",
        "boring",
        "stupid",
        "dumb",
        "pathetic",
        "disgusting",
        "unwatchable",
        "unbearable",
        "cringe",
        "crappy",
        "rubbish",
        "garbage",
        "trashy",
        "mediocre",
        "forgettable",
        "tedious",
        "sucks",
        "sucked",
        "painful",
        "slow",
        "confusing",
    ]

    positive_count = sum(1 for word in positive_keywords if word in text_lower)
    negative_count = sum(1 for word in negative_keywords if word in text_lower)

    if positive_count > negative_count:
        sentiment = "positive"
        confidence = min(0.95, 0.6 + (positive_count / (len(text) / 100)) * 0.35)
    elif negative_count > positive_count:
        sentiment = "negative"
        confidence = min(0.95, 0.6 + (negative_count / (len(text) / 100)) * 0.35)
    else:
        sentiment = "positive"
        confidence = 0.55

    return PredictionResponse(
        sentiment=sentiment,
        confidence=round(confidence, 3),
        model="fallback",
    )


@app.get("/api/v1/info")
async def info():
    """Get API information"""
    return {
        "name": "IMDB Sentiment Analyzer API",
        "version": "1.0.0",
        "endpoints": [
            "/api/v1/health - Health check",
            "/api/v1/predict - Make a prediction",
            "/api/v1/info - API information",
        ],
        "model_loaded": classifier is not None and vectorizer is not None,
    }


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(app, host="0.0.0.0", port=8000)
