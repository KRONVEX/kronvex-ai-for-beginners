"""Track 4 Lab — Edge AI Quantization & Local RAM/VRAM Estimator (Pure Python 3.15)."""
from __future__ import annotations

from dataclasses import dataclass

BYTES_PER_PARAM: dict[str, float] = {
    "FP16": 2.0,
    "Q8_0": 1.05,
    "Q4_K_M": 0.58,
}


@dataclass
class EdgePlan:
    params_b: float
    quant: str
    context_k: int
    weights_gb: float
    total_ram_gb: float
    device_tier: str


def estimate_edge(params_b: float, quant: str = "Q4_K_M", context_k: int = 8) -> EdgePlan:
    bpp = BYTES_PER_PARAM.get(quant, 0.58)
    weights = round(params_b * bpp, 2)
    kv = params_b * 0.018 * context_k
    total = round((weights + kv) * 1.15, 2)

    if total <= 4.5:
        tier = "Phone / Browser WebGPU / 8GB Laptop"
    elif total <= 10.0:
        tier = "Consumer 16GB Laptop / RTX 4060"
    elif total <= 24.0:
        tier = "Apple Silicon 32GB / RTX 4090"
    else:
        tier = "Mac Studio 64GB+ / Datacenter GPU"

    return EdgePlan(params_b, quant, context_k, weights, total, tier)


if __name__ == "__main__":
    for q in ("FP16", "Q8_0", "Q4_K_M"):
        plan = estimate_edge(8.0, q, 8)
        print(f"8B @ {plan.quant:6s} -> weights={plan.weights_gb:5.2f}GB | total={plan.total_ram_gb:5.2f}GB | {plan.device_tier}")
