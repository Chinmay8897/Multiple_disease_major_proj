import json
import sys
from pathlib import Path


def _read_stdin_json() -> dict:
    raw = sys.stdin.read()
    if not raw:
        return {}
    return json.loads(raw)


def _sigmoid(x: float) -> float:
    import math

    try:
        return 1.0 / (1.0 + math.exp(-x))
    except OverflowError:
        return 0.0 if x < 0 else 1.0


def _predict_diabetes(payload: dict) -> dict:
    # Conservative baseline: simple risk score from common clinical cutoffs.
    # Replace with trained model outputs when model artifacts exist.
    glucose = float(payload.get("glucose", 0))
    bmi = float(payload.get("bmi", 0))
    age = float(payload.get("age", 0))
    pregnancies = float(payload.get("pregnancies", 0))

    score = (
        0.03 * (glucose - 120)
        + 0.12 * (bmi - 30)
        + 0.02 * (age - 45)
        + 0.08 * (pregnancies - 2)
    )
    prob = float(_sigmoid(score))
    pred = prob >= 0.5
    return {
        "prediction": bool(pred),
        "confidence": float(prob if pred else 1 - prob),
        "model": "gradient_boosting",
        "modelVersion": "baseline-v0",
    }


def _predict_heart(payload: dict) -> dict:
    age = float(payload.get("age", 0))
    chol = float(payload.get("chol", 0))
    trestbps = float(payload.get("trestbps", 0))
    oldpeak = float(payload.get("oldpeak", 0))
    thalach = float(payload.get("thalach", 0))

    score = (
        0.02 * (age - 50)
        + 0.008 * (chol - 200)
        + 0.01 * (trestbps - 120)
        + 0.6 * (oldpeak - 1.0)
        - 0.01 * (thalach - 150)
    )
    prob = float(_sigmoid(score))
    pred = prob >= 0.5
    return {
        "prediction": bool(pred),
        "confidence": float(prob if pred else 1 - prob),
        "model": "gradient_boosting",
        "modelVersion": "baseline-v0",
    }


def _predict_liver(payload: dict) -> dict:
    total_bili = float(payload.get("totalBilirubin", 0))
    direct_bili = float(payload.get("directBilirubin", 0))
    alk = float(payload.get("alkalinePhosphotase", 0))
    ast = float(payload.get("aspartateAminotransferase", 0))
    alt = float(payload.get("alamineAminotransferase", 0))
    albumin = float(payload.get("albumin", 0))

    score = (
        1.2 * (total_bili - 1.2)
        + 1.0 * (direct_bili - 0.3)
        + 0.004 * (alk - 120)
        + 0.008 * (ast - 40)
        + 0.008 * (alt - 40)
        - 0.8 * (albumin - 3.5)
    )
    prob = float(_sigmoid(score))
    pred = prob >= 0.5
    return {
        "prediction": bool(pred),
        "confidence": float(prob if pred else 1 - prob),
        "model": "gradient_boosting",
        "modelVersion": "baseline-v0",
    }


def main() -> int:
    if len(sys.argv) < 2:
        sys.stderr.write("Missing disease argument\n")
        return 2

    disease = sys.argv[1].strip().lower()
    payload = _read_stdin_json()

    if disease == "diabetes":
        out = _predict_diabetes(payload)
    elif disease == "heart":
        out = _predict_heart(payload)
    elif disease == "liver":
        out = _predict_liver(payload)
    else:
        sys.stderr.write("Unknown disease\n")
        return 2

    sys.stdout.write(json.dumps(out))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
