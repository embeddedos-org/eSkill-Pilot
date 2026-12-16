# model-quantization (built in)

- **What:** Shrink a model for on-device inference and measure what it cost in accuracy: GGUF with [llama.cpp](https://github.com/ggml-org/llama.cpp) (`tools/quantize`), or ONNX with ONNX Runtime's quantization tools.
- **Use for:** Preparing models for eLLM/eAI-style targets; choosing a quant type against a RAM/flash budget; checking a quantized model against the original.
- **Not for:** `ebuild quantize`: its README says the backends are not implemented (writes nothing, exits 2). Training or fine-tuning.
- **Needs:** a llama.cpp build (`llama-quantize`, `llama-perplexity`) or `pip install onnx onnxruntime` (ask first); model license allows redistribution of derivatives (check before publishing).

## GGUF (llama.cpp)

```bash
python convert_hf_to_gguf.py --outfile model-bf16.gguf --outtype bf16 <hf-model-dir-or --remote id>
./build/bin/llama-quantize model-bf16.gguf model-Q4_K_M.gguf Q4_K_M        # or Q8_0, Q5_K_M, ...
./build/bin/llama-quantize --imatrix imatrix.dat model-bf16.gguf model-Q4_K_M.gguf Q4_K_M   # importance matrix: less loss
```

Accuracy loss is measured as perplexity and/or KL divergence against the unquantized model (llama.cpp's quantize README); run `llama-perplexity` on the same text for both files and report both numbers.

## ONNX Runtime

```python
from onnxruntime.quantization import quantize_dynamic, QuantType
quantize_dynamic("model.onnx", "model.int8.onnx", weight_type=QuantType.QInt8)   # weights only, no calibration
```

`quantize_static(...)` quantizes activations too and needs a calibration data reader with representative inputs.

## Decide and report

| Measure | Original | Quantized |
|---|---|---|
| File size / peak RAM | | |
| Tokens/s or latency on the target (or EoSim/host, labelled) | | |
| Perplexity / KLD or task accuracy on a fixed eval set | | |

Pick the smallest type whose quality loss is acceptable for the task, and say where it was measured (host vs device). Never claim on-device numbers from a host run.
