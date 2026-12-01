"""Track 1 Lab — Binary Neural Perceptron Trained From Scratch (Pure Python 3.15, 0 deps)."""
from __future__ import annotations

import math
from dataclasses import dataclass

DATASET: list[tuple[float, float, int]] = [
    (-0.8, 0.7, 1),
    (-0.4, 0.6, 1),
    (0.2, 0.5, 1),
    (0.5, 0.8, 1),
    (0.7, -0.6, 0),
    (0.4, -0.7, 0),
    (-0.2, -0.5, 0),
    (-0.6, -0.8, 0),
]


def sigmoid(z: float) -> float:
    clamped = max(-20.0, min(20.0, z))
    return 1.0 / (1.0 + math.exp(-clamped))


@dataclass
class TrainResult:
    w1: float
    w2: float
    bias: float
    accuracy: float
    loss: float


def train_perceptron(epochs: int = 120, lr: float = 0.8) -> TrainResult:
    w1, w2, bias = 0.25, -0.35, 0.05
    n = len(DATASET)

    for _ in range(epochs):
        dw1 = dw2 = db = 0.0
        for x, y, label in DATASET:
            pred = sigmoid(w1 * x + w2 * y + bias)
            err = pred - label
            dw1 += err * x
            dw2 += err * y
            db += err
        w1 -= lr * (dw1 / n)
        w2 -= lr * (dw2 / n)
        bias -= lr * (db / n)

    correct = 0
    total_loss = 0.0
    for x, y, label in DATASET:
        p = sigmoid(w1 * x + w2 * y + bias)
        if (1 if p >= 0.5 else 0) == label:
            correct += 1
        total_loss += -(label * math.log(p + 1e-9) + (1 - label) * math.log(1 - p + 1e-9))

    return TrainResult(
        w1=round(w1, 4),
        w2=round(w2, 4),
        bias=round(bias, 4),
        accuracy=round((correct / n) * 100.0, 2),
        loss=round(total_loss / n, 4),
    )


if __name__ == "__main__":
    res = train_perceptron()
    print(f"[Track 1 · Python 3.15] Trained 120 epochs -> acc={res.accuracy}% loss={res.loss} (w1={res.w1}, w2={res.w2}, b={res.bias})")
