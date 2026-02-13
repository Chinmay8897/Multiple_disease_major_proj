import pytest


@pytest.fixture(scope="session")
def base_url():
    return "http://0.0.0.0:5000"


@pytest.fixture(scope="session")
def client():
    import requests

    return requests.Session()


def test_diabetes_validation_error(client, base_url):
    r = client.post(f"{base_url}/api/predict/diabetes", json={})
    assert r.status_code == 400
    body = r.json()
    assert "message" in body


def test_diabetes_success(client, base_url):
    payload = {
        "pregnancies": 2,
        "glucose": 148,
        "bloodPressure": 72,
        "skinThickness": 35,
        "insulin": 0,
        "bmi": 33.6,
        "diabetesPedigreeFunction": 0.627,
        "age": 50,
    }
    r = client.post(f"{base_url}/api/predict/diabetes", json=payload)
    assert r.status_code == 200
    body = r.json()
    assert body["disease"] == "Diabetes"
    assert body["result"] in ["Positive", "Negative"]
    assert 0 <= body["confidence"] <= 1


def test_heart_success(client, base_url):
    payload = {
        "age": 63,
        "sex": 1,
        "cp": 3,
        "trestbps": 145,
        "chol": 233,
        "fbs": 1,
        "restecg": 0,
        "thalach": 150,
        "exang": 0,
        "oldpeak": 2.3,
        "slope": 0,
        "ca": 0,
        "thal": 1,
    }
    r = client.post(f"{base_url}/api/predict/heart", json=payload)
    assert r.status_code == 200
    body = r.json()
    assert body["disease"] == "Heart Disease"
    assert 0 <= body["confidence"] <= 1


def test_liver_success(client, base_url):
    payload = {
        "age": 65,
        "gender": 1,
        "totalBilirubin": 0.7,
        "directBilirubin": 0.1,
        "alkalinePhosphotase": 187,
        "alamineAminotransferase": 16,
        "aspartateAminotransferase": 18,
        "totalProteins": 6.8,
        "albumin": 3.3,
        "albuminAndGlobulinRatio": 0.9,
    }
    r = client.post(f"{base_url}/api/predict/liver", json=payload)
    assert r.status_code == 200
    body = r.json()
    assert body["disease"] == "Liver Disease"
    assert 0 <= body["confidence"] <= 1


#try??
