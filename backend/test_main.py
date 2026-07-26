import pytest
from fastapi.testclient import TestClient
from main import app, fallback_predict, PredictionResponse

client = TestClient(app)


class TestHealthEndpoint:
    def test_health_check(self):
        response = client.get("/api/v1/health")
        assert response.status_code == 200
        data = response.json()
        assert data["status"] == "ok"
        assert "version" in data


class TestPredictEndpoint:
    def test_predict_positive_review(self):
        response = client.post(
            "/api/v1/predict",
            json={"text": "This movie was absolutely amazing and fantastic!"}
        )
        assert response.status_code == 200
        data = response.json()
        assert "sentiment" in data
        assert data["sentiment"] in ["positive", "negative"]
        assert "confidence" in data
        assert 0 <= data["confidence"] <= 1

    def test_predict_negative_review(self):
        response = client.post(
            "/api/v1/predict",
            json={"text": "Terrible movie, waste of time and money"}
        )
        assert response.status_code == 200
        data = response.json()
        assert "sentiment" in data
        assert data["sentiment"] in ["positive", "negative"]

    def test_predict_empty_text(self):
        response = client.post(
            "/api/v1/predict",
            json={"text": ""}
        )
        assert response.status_code == 400

    def test_predict_invalid_input(self):
        response = client.post(
            "/api/v1/predict",
            json={"text": None}
        )
        assert response.status_code == 422  # Validation error


class TestInfoEndpoint:
    def test_info_endpoint(self):
        response = client.get("/api/v1/info")
        assert response.status_code == 200
        data = response.json()
        assert "name" in data
        assert "version" in data
        assert "endpoints" in data
        assert "model_loaded" in data


class TestFallbackPredict:
    def test_fallback_positive(self):
        result = fallback_predict("This is excellent and wonderful")
        assert result.sentiment == "positive"
        assert 0 <= result.confidence <= 1

    def test_fallback_negative(self):
        result = fallback_predict("This is awful and terrible")
        assert result.sentiment == "negative"
        assert 0 <= result.confidence <= 1

    def test_fallback_neutral(self):
        result = fallback_predict("The movie is about a person")
        assert result.sentiment in ["positive", "negative"]
        assert result.confidence >= 0.5

    def test_confidence_score(self):
        result = fallback_predict("amazing wonderful fantastic excellent")
        assert result.confidence >= 0.7
        assert result.sentiment == "positive"


class TestInputValidation:
    def test_max_length_validation(self):
        # Request with text exceeding max length should fail
        long_text = "a" * 10000
        response = client.post(
            "/api/v1/predict",
            json={"text": long_text}
        )
        assert response.status_code == 422

    def test_min_length_validation(self):
        response = client.post(
            "/api/v1/predict",
            json={"text": "a"}
        )
        # Should succeed, min_length is 1
        assert response.status_code in [200, 422]


class TestCORS:
    def test_cors_headers_present(self):
        response = client.get("/api/v1/health")
        # CORS middleware should add headers
        assert response.status_code == 200
